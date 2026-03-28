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
        // Fetch Class Details (for Name)
        const classDetails = await prisma.class.findUnique({
            where: { id: classId },
            select: { name: true }
        });

        // Fetch Attendance Records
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
            // Convert UTC to IST (UTC + 5:30)
            const utcDate = new Date(record.date);
            const istOffset = 5.5 * 60 * 60 * 1000; // 5 hours 30 minutes in milliseconds
            const istDate = new Date(utcDate.getTime() + istOffset);

            // Format date as DD/MM/YYYY for better Excel compatibility
            const day = String(istDate.getUTCDate()).padStart(2, '0');
            const month = String(istDate.getUTCMonth() + 1).padStart(2, '0');
            const year = istDate.getUTCFullYear();
            const date = `${day}/${month}/${year}`;

            // Format time as HH:MM:SS
            const hours = String(istDate.getUTCHours()).padStart(2, '0');
            const minutes = String(istDate.getUTCMinutes()).padStart(2, '0');
            const seconds = String(istDate.getUTCSeconds()).padStart(2, '0');
            const time = `${hours}:${minutes}:${seconds}`;

            return `${record.student.regNo},${record.student.name},${date},${time}`;
        }).join('\n');

        const csvContent = csvHeader + csvRows;

        // Generate Filename: className_Date_Time.csv
        // Example: CSE-A_08-01-2025_16-30-05.csv
        const className = classDetails?.name.replace(/[^a-zA-Z0-9-_]/g, '_') || 'UnknownClass';

        const now = new Date();
        const istNow = new Date(now.getTime() + (5.5 * 60 * 60 * 1000));

        const fDate = `${String(istNow.getUTCDate()).padStart(2, '0')}-${String(istNow.getUTCMonth() + 1).padStart(2, '0')}-${istNow.getUTCFullYear()}`;
        const fTime = `${String(istNow.getUTCHours()).padStart(2, '0')}-${String(istNow.getUTCMinutes()).padStart(2, '0')}-${String(istNow.getUTCSeconds()).padStart(2, '0')}`;

        const filename = `${className}_${fDate}_${fTime}.csv`;

        return new NextResponse(csvContent, {
            headers: {
                'Content-Type': 'text/csv',
                'Content-Disposition': `attachment; filename="${filename}"`,
            },
        });

    } catch (error) {
        console.error('Export error:', error);
        return NextResponse.json({ error: 'Failed to export' }, { status: 500 });
    }
}
