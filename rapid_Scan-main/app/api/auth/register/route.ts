import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
    try {
        const { username, password } = await request.json();

        if (!username || !password) {
            return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });
        }

        const existing = await prisma.instructor.findUnique({
            where: { username },
        });

        if (existing) {
            return NextResponse.json({ error: 'Username already exists' }, { status: 400 });
        }

        const instructor = await prisma.instructor.create({
            data: { username, password }, // In prod, hash password
        });

        return NextResponse.json({ success: true, instructor });

    } catch (error) {
        console.error('Register error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
