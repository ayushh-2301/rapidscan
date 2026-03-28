import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { format } from 'date-fns';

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

        // Format as CSV
        const csvHeader = 'Registration No,Name,Date,Time\n';
        const csvRows = attendances.map((record) => {
            const date = format(record.date, 'yyyy-MM-dd');
            const time = format(record.date, 'HH:mm:ss');
            return `${record.student.regNo},${record.student.name},${date},${time}`;
        }).join('\n');

        const csvContent = csvHeader + csvRows;

        return new NextResponse(csvContent, {
            headers: {
                'Content-Type': 'text/csv',
                'Content-Disposition': `attachment; filename="attendance_${classId}.csv"`,
            },
        });

    } catch (error) {
        console.error('Export error:', error);
        return NextResponse.json({ error: 'Failed to export' }, { status: 500 });
    }
}
