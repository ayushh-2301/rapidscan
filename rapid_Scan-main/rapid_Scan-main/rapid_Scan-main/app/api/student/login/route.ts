import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const { regNo } = await request.json();

        console.log('Student login attempt:', { regNo });

        if (!regNo) {
            return NextResponse.json({
                error: 'Registration number is required'
            }, { status: 400 });
        }

        // Trim whitespace from registration number (leading and trailing spaces)
        // This allows "24BSA12345 " or " 24BSA12345" to match "24BSA12345"
        const sanitizedRegNo = String(regNo).trim();

        if (!sanitizedRegNo || sanitizedRegNo.length === 0) {
            return NextResponse.json({
                error: 'Registration number cannot be empty'
            }, { status: 400 });
        }

        console.log('Searching for student with regNo:', sanitizedRegNo);

        // Find student by registration number (case-insensitive)
        const student = await prisma.student.findFirst({
            where: {
                regNo: {
                    equals: sanitizedRegNo,
                    mode: 'insensitive'
                }
            }
        });

        if (!student) {
            console.log('Student not found with regNo:', sanitizedRegNo);
            return NextResponse.json({
                error: 'Student not found. Please check your registration number.'
            }, { status: 404 });
        }

        console.log('Student found:', {
            id: student.id,
            regNo: student.regNo,
            name: student.name
        });

        return NextResponse.json({
            student: {
                id: student.id,
                regNo: student.regNo,
                name: student.name
            }
        });

    } catch (error: any) {
        console.error('Student login error:', error);
        // Expose error details for debugging
        return NextResponse.json({
            error: `Internal server error: ${error.message || String(error)}`
        }, { status: 500 });
    }
}
