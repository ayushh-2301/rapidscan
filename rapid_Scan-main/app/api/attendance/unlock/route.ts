import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const { classId } = await request.json();

        if (!classId) {
            return NextResponse.json({ error: 'Class ID is required' }, { status: 400 });
        }

        // Delete all attendance attempts (blocks) for this class
        // This effectively "unlocks" all students so they can mark attendance again if needed
        // (e.g. for the next class or if the teacher restarts the session)
        const result = await prisma.attendanceAttempt.deleteMany({
            where: { classId }
        });

        console.log(`Unlocked class ${classId}. Removed ${result.count} blocks.`);

        return NextResponse.json({
            success: true,
            message: 'Class unlocked successfully',
            count: result.count
        });

    } catch (error) {
        console.error('Unlock class error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
