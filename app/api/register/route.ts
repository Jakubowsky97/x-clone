import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export const POST = async (request: Request) => {
    try {
        const { email, password, name, phoneNumber, month, day, year } = await request.json();
        if ((!email && !phoneNumber) || !password || !name || !month || !day || !year) {
            return new Response('Missing required fields', { status: 400 });
        }

        // Check if user already exists
        const existingUser = await prisma.user.findUnique({
            where: { email }
        });

        if (existingUser) {
            return new Response('User already exists', { status: 409 });
        } else {
            console.log('No existing user found, proceeding to create a new user.');
        }

        // Hash password
        const passwordHashed = await bcrypt.hash(password, 10);

        // Create username
        const usernameBase = name.toLowerCase().replace(/\s+/g, '');
        let username = usernameBase;
        let suffix = 1;

        while (await prisma.user.findUnique({ where: { username } })) {
            username = `${usernameBase}${suffix}`;
            suffix++;
        }

        // Create new user
        await prisma.user.create({
            data: {
                email,
                name,
                phoneNumber,
                username,
                passwordHashed,
                birthDate: new Date(`${year}-${month}-${day}`)
            }
        })

        return new Response(JSON.stringify({ message: 'User registered successfully' }), { status: 200 });
    } catch (error) {
        console.error('Error parsing request JSON:', error);
        return new Response('Invalid request', { status: 400 });
    }
}