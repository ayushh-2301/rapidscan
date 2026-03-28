import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const username = 'admin';
    const password = 'password';

    const existing = await prisma.instructor.findUnique({
        where: { username },
    });

    if (!existing) {
        await prisma.instructor.create({
            data: {
                username,
                password,
            },
        });
        console.log('Created default instructor: admin / password');
    } else {
        console.log('Instructor already exists');
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
