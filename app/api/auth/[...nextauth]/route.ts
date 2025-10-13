import NextAuth, { SessionStrategy } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import AppleProvider from "next-auth/providers/apple";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { PrismaAdapter } from "@auth/prisma-adapter";

const options = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt" as SessionStrategy,
  },
  providers: [
    AppleProvider({
      clientId: process.env.APPLE_ID!,
      clientSecret: process.env.APPLE_SECRET!,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      allowDangerousEmailAccountLinking: true,
    }),
    CredentialsProvider({
      credentials: {
        email: { label: "Email", type: "text" },
        emailOrPhone: { label: "Email or Phone", type: "text" },
        phone: { label: "Phone", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.password) {
          throw new Error("Missing password");
        }

        const identifier = credentials.email || credentials.phone;

        if (!identifier) {
          throw new Error("Missing email or phone");
        }
        const user = await prisma.user.findFirst({
          where: {
            OR: [{ email: identifier }, { phoneNumber: identifier }],
          },
        });

        if (!user) throw new Error("User not found");

        if (!user.passwordHashed) {
          throw new Error("Please sign in with Google or Apple");
        }

        const isValid = await bcrypt.compare(
          credentials.password,
          user.passwordHashed
        );
        if (!isValid) throw new Error("Invalid password");

        // Zwróć obiekt użytkownika (bez hasła)
        return {
          id: user.id,
          email: user.email,
          phone: user.phoneNumber,
          name: user.name || null,
          username: user.username,
          image: user.image || null,
        };
      },
    }),
  ],
  pages: {
    signIn: "/flow/signin",
    signUp: "/flow/signup",
  },
  // callbacks: {
  //   async jwt({ token, user }) {
  //     if (user) {
  //       token.id = user.id
  //     }
  //     return token
  //   },
  //   async session({ session, token }) {
  //     if (session.user) {
  //       session.user.id = token.id as string
  //     }
  //     return session
  //   }
  // }
};

const handler = NextAuth(options);

export { handler as GET, handler as POST };
