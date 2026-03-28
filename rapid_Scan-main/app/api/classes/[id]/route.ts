import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const classData = await prisma.class.findUnique({
            where: { id },
            include: {
                enrollments: {
                    include: { student: true }
                }
            }
        });

        if (!classData) {
            return NextResponse.json({ error: 'Class not found' }, { status: 404 });
        }

        // Transform for frontend compatibility
        const response = {
            ...classData,
            students: classData.enrollments.map(e => e.student)
        };

        return NextResponse.json({ class: response });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch class' }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        // Delete class (enrollments will cascade)
        await prisma.class.delete({
            where: { id },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Delete class error:', error);
        return NextResponse.json({ error: 'Failed to delete class' }, { status: 500 });
    }
}
