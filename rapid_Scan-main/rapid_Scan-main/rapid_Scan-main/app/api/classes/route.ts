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
        return NextResponse.json({ error: 'Failed to fetch classes' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const name = formData.get('name') as string;
        const instructorId = formData.get('instructorId') as string;
        const file = formData.get('file') as File;

        if (!name || !instructorId || !file) {
            console.error('Missing fields:', { name, instructorId, file: !!file });
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        // Parse Excel
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const workbook = XLSX.read(buffer, { type: 'buffer' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];

        // Get headers first to validate
        const headerRows = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as string[][];
        const headers = headerRows[0];

        if (!headers || headers.length < 2) {
            return NextResponse.json({ error: 'Invalid file format. File is empty or missing headers.' }, { status: 400 });
        }

        const col1 = headers[0]?.toString().toUpperCase().trim();
        const col2 = headers[1]?.toString().toUpperCase().trim();

        if (col1 !== 'REGISTRATION' || col2 !== 'NAME') {
            return NextResponse.json({
                error: `Invalid format. Expected columns "REGISTRATION" and "NAME", but found "${headers[0]}" and "${headers[1]}"`
            }, { status: 400 });
        }

        const jsonData = XLSX.utils.sheet_to_json(sheet) as any[];

        console.log('Uploaded Excel Data (First Row):', jsonData[0]);

        // Validate and format students
        const studentsToCreate = jsonData.map((row) => {
            const keys = Object.keys(row);
            const regKey = keys.find(k => k.toUpperCase().trim() === 'REGISTRATION');
            const nameKey = keys.find(k => k.toUpperCase().trim() === 'NAME');

            if (!regKey || !nameKey) return null;

            const regNo = row[regKey];
            const studentName = row[nameKey];

            if (!regNo || !studentName) {
                return null;
            }

            return {
                regNo: String(regNo),
                name: String(studentName),
            };
        }).filter(Boolean) as { regNo: string, name: string }[];

        console.log('Valid Students to Create:', studentsToCreate.length);

        if (studentsToCreate.length === 0) {
            return NextResponse.json({ error: 'No valid students found. Please check the file content.' }, { status: 400 });
        }

        // Step 1: Upsert all students (reuse if exist, create if new)
        const studentRecords = await Promise.all(
            studentsToCreate.map(s =>
                prisma.student.upsert({
                    where: { regNo: s.regNo },
                    update: { name: s.name },
                    create: { regNo: s.regNo, name: s.name }
                })
            )
        );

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
                    include: { student: true }
                },
                _count: { select: { enrollments: true } }
            }
        });

        // Transform for frontend compatibility
        const response = {
            ...newClass,
            students: newClass.enrollments.map(e => e.student),
            _count: { students: newClass._count.enrollments }
        };

        return NextResponse.json({ success: true, class: response });

    } catch (error) {
        console.error('Create class error:', error);
        return NextResponse.json({ error: 'Failed to create class' }, { status: 500 });
    }
}
