import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const classId = searchParams.get('classId');

    if (!classId) {
        return NextResponse.json({ error: 'Class ID required' }, { status: 400 });
    }

    try {
        const attendances = await prisma.attendance.findMany({
            where: { classId },
            include: {
                student: true,
            },
            orderBy: { date: 'desc' },
        });

        return NextResponse.json({ attendances });

    } catch (error) {
        console.error('Fetch attendance error:', error);
        return NextResponse.json({ error: 'Failed to fetch attendance' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    const { searchParams } = new URL(request.url);
    const classId = searchParams.get('classId');

    if (!classId) {
        return NextResponse.json({ error: 'Class ID required' }, { status: 400 });
    }

    try {
        await prisma.attendance.deleteMany({
            where: { classId },
        });

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Clear attendance error:', error);
        return NextResponse.json({ error: 'Failed to clear attendance' }, { status: 500 });
    }
}
