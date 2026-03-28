import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import * as XLSX from 'xlsx';
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const instructorId = searchParams.get('instructorId');
    if (!instructorId) {
        return NextResponse.json({ error: 'Instructor ID required' }, { status: 400 });
    }
    try {
        const classes = await prisma.class.findMany({
            where: { instructorId },
            orderBy: { createdAt: 'desc' },
            include: { _count: { select: { enrollments: true } } }
        });

        // Transform for frontend compatibility
        const transformedClasses = classes.map(c => ({
            ...c,
            _count: { students: c._count.enrollments }
        }));

        return NextResponse.json({ classes: transformedClasses });
    } catch (error) {
        console.error('GET classes error:', error);
        return NextResponse.json({ error: 'Failed to fetch classes' }, { status: 500 });
    }
}
export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const name = formData.get('name') as string;
        const instructorId = formData.get('instructorId') as string;
        const file = formData.get('file') as File;
        console.log('Received class creation request:', { name, instructorId, hasFile: !!file });
        if (!name || !instructorId || !file) {
            console.error('Missing required fields:', { name: !!name, instructorId: !!instructorId, file: !!file });
            return NextResponse.json({
                error: 'Missing required fields. Please provide class name, instructor ID, and Excel file.'
            }, { status: 400 });
        }
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        let workbook;
        try {
            workbook = XLSX.read(buffer, { type: 'buffer' });
        } catch (error) {
            console.error('Excel parsing error:', error);
            return NextResponse.json({
                error: 'Invalid Excel file. Please upload a valid .xlsx or .xls file.'
            }, { status: 400 });
        }
        const sheetName = workbook.SheetNames[0];
        if (!sheetName) {
            return NextResponse.json({
                error: 'Excel file is empty. Please add a sheet with student data.'
            }, { status: 400 });
        }
        const sheet = workbook.Sheets[sheetName];
        const headerRows = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as string[][];
        const headers = headerRows[0];
        console.log('Excel headers found:', headers);
        if (!headers || headers.length < 2) {
            return NextResponse.json({
                error: 'Invalid file format. Excel file must have at least 2 columns with headers.'
            }, { status: 400 });
        }
        const col1 = headers[0]?.toString().toUpperCase().trim();
        const col2 = headers[1]?.toString().toUpperCase().trim();
        if (col1 !== 'REGISTRATION' || col2 !== 'NAME') {
            return NextResponse.json({
                error: `Invalid column headers. Expected "REGISTRATION" and "NAME", but found "${headers[0]}" and "${headers[1]}".`
            }, { status: 400 });
        }
        const jsonData = XLSX.utils.sheet_to_json(sheet) as any[];
        console.log(`Parsed ${jsonData.length} rows from Excel`);
        if (jsonData.length > 0) {
            console.log('First row sample:', jsonData[0]);
        }
        const studentsToCreate = jsonData.map((row, index) => {
            const keys = Object.keys(row);
            const regKey = keys.find(k => k.toUpperCase().trim() === 'REGISTRATION');
            const nameKey = keys.find(k => k.toUpperCase().trim() === 'NAME');
            if (!regKey || !nameKey) {
                console.warn(`Row ${index + 2}: Missing REGISTRATION or NAME column`);
                return null;
            }
            const regNo = row[regKey];
            const studentName = row[nameKey];
            if (!regNo || !studentName) {
                console.warn(`Row ${index + 2}: Empty REGISTRATION or NAME value`);
                return null;
            }
            const sanitizedRegNo = String(regNo).trim();
            const sanitizedName = String(studentName).trim();
            if (!sanitizedRegNo || sanitizedRegNo.length === 0) {
                console.warn(`Row ${index + 2}: Invalid registration number`);
                return null;
            }
            if (!sanitizedName || sanitizedName.length < 2) {
                console.warn(`Row ${index + 2}: Invalid name (too short)`);
                return null;
            }
            return {
                regNo: sanitizedRegNo,
                name: sanitizedName,
            };
        }).filter(Boolean) as { regNo: string, name: string }[];
        console.log(`Valid students: ${studentsToCreate.length}`);
        if (studentsToCreate.length === 0) {
            return NextResponse.json({
                error: 'No valid students found in Excel file.'
            }, { status: 400 });
        }
        if (studentsToCreate.length > 0) {
            console.log('Sample students:', studentsToCreate.slice(0, 3));
        }

        // Step 1: Upsert all students (reuse if exist, create if new)
        const studentRecords = await Promise.all(
            studentsToCreate.map(s =>
                prisma.student.upsert({
                    where: { regNo: s.regNo },
                    update: { name: s.name }, // Update name if it changed
                    create: { regNo: s.regNo, name: s.name }
                })
            )
        );

        console.log(`Upserted ${studentRecords.length} students`);

        // Step 2: Create class with enrollments
        const newClass = await prisma.class.create({
            data: {
                name,
                instructorId,
                enrollments: {
                    create: studentRecords.map(student => ({
                        studentId: student.id
                    }))
                }
            },
            include: {
                enrollments: {
                    include: {
                        student: true
                    }
                },
                _count: { select: { enrollments: true } }
            }
        });

        console.log(`Class created: ${newClass.id} with ${newClass._count.enrollments} students`);

        // Transform for frontend compatibility
        const response = {
            ...newClass,
            students: newClass.enrollments.map(e => e.student),
            _count: { students: newClass._count.enrollments }
        };

        return NextResponse.json({
            success: true,
            class: response,
            message: `Class "${name}" created with ${newClass._count.enrollments} students`
        });
    } catch (error: any) {
        console.error('Create class error:', error);
        if (error.code === 'P2002') {
            return NextResponse.json({
                error: 'Duplicate entry found.'
            }, { status: 400 });
        }
        if (error.code === 'P2003') {
            return NextResponse.json({
                error: 'Invalid instructor ID.'
            }, { status: 400 });
        }
        return NextResponse.json({
            error: 'Failed to create class.',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        }, { status: 500 });
    }
}