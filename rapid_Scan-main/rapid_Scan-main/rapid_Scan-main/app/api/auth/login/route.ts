import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const { username, password } = await request.json();

        if (!username || !password) {
            return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });
        }

        const instructor = await prisma.instructor.findUnique({
            where: { username },
        });

        if (!instructor || instructor.password !== password) { // In prod, use bcrypt
            return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
        }

        // In a real app, set a session/cookie here. 
        // For this simple app, we'll return the user info and handle state on client or use basic auth.
        return NextResponse.json({
            success: true,
            instructor: { id: instructor.id, username: instructor.username }
        });

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
