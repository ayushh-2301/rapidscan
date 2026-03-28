import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { startOfDay, endOfDay } from 'date-fns';

// Helper function to extract IP address
function getClientIp(request: Request): string {
    const forwarded = request.headers.get('x-forwarded-for');
    const realIp = request.headers.get('x-real-ip');

    if (forwarded) {
        return forwarded.split(',')[0].trim();
    }
    if (realIp) {
        return realIp;
    }
    return 'unknown';
}

// Helper function to create device fingerprint
function getDeviceFingerprint(request: Request): string {
    const userAgent = request.headers.get('user-agent') || '';
    const acceptLanguage = request.headers.get('accept-language') || '';

    // Create a simple fingerprint from User-Agent and language
    // In production, you might want to use a more sophisticated fingerprinting library
    return `${userAgent}|${acceptLanguage}`;
}

export async function POST(request: Request) {
    try {
        const { studentId, token } = await request.json();

        if (!studentId || !token) {
            return NextResponse.json({ error: 'Missing data' }, { status: 400 });
        }

        // Token format: "classId:timestamp"
        const [classId, timestampStr] = token.split(':');
        const timestamp = parseInt(timestampStr);

        if (!classId || isNaN(timestamp)) {
            return NextResponse.json({ error: 'Invalid QR code' }, { status: 400 });
        }

        // Validate timestamp (allow 15 seconds drift/delay: 5s refresh + 10s grace)
        const now = Date.now();
        if (Math.abs(now - timestamp) > 15000) {
            return NextResponse.json({ error: 'QR code expired' }, { status: 400 });
        }

        // Extract IP and fingerprint
        const ipAddress = getClientIp(request);
        const fingerprint = getDeviceFingerprint(request);

        // Check for recent attempts from same device (within 20 minutes)
        const twentyMinutesAgo = new Date(Date.now() - 20 * 60 * 1000);

        const recentAttempt = await prisma.attendanceAttempt.findFirst({
            where: {
                ipAddress,
                fingerprint,
                timestamp: {
                    gte: twentyMinutesAgo,
                },
                success: true,
            },
            orderBy: {
                timestamp: 'desc',
            },
        });

        if (recentAttempt) {
            const timeLeft = Math.ceil((recentAttempt.timestamp.getTime() + 20 * 60 * 1000 - Date.now()) / 60000);

            // Log failed attempt
            await prisma.attendanceAttempt.create({
                data: {
                    ipAddress,
                    fingerprint,
                    studentId,
                    classId,
                    success: false,
                },
            });

            return NextResponse.json({
                error: `Device blocked. Another student marked attendance from this device recently. Wait ${timeLeft} minutes.`
            }, { status: 429 });
        }

        // Verify student is enrolled in this class
        const enrollment = await prisma.classEnrollment.findUnique({
            where: {
                studentId_classId: {
                    studentId,
                    classId
                }
            }
        });

        if (!enrollment) {
            return NextResponse.json({ error: 'Student not enrolled in this class' }, { status: 403 });
        }

        // Check if already marked today
        const todayStart = startOfDay(new Date());
        const todayEnd = endOfDay(new Date());

        const existingAttendance = await prisma.attendance.findFirst({
            where: {
                studentId,
                classId,
                date: {
                    gte: todayStart,
                    lte: todayEnd,
                },
            },
        });

        if (existingAttendance) {
            return NextResponse.json({ error: 'Attendance already marked for today' }, { status: 400 });
        }

        // Mark attendance and log successful attempt
        const [attendance] = await prisma.$transaction([
            prisma.attendance.create({
                data: {
                    studentId,
                    classId,
                },
            }),
            prisma.attendanceAttempt.create({
                data: {
                    ipAddress,
                    fingerprint,
                    studentId,
                    classId,
                    success: true,
                },
            }),
        ]);

        return NextResponse.json({ success: true, attendance });

    } catch (error) {
        console.error('Mark attendance error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
