import type { NextAuthOptions } from 'next-auth';
import { getServerSession } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import bcrypt from 'bcryptjs';

import db from '@/lib/db';
import User from '@/lib/models/User';

export const authOptions: NextAuthOptions = {
  session: {
    strategy: 'jwt',
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        await db();

        const user = await User.findOne({ email: String(credentials.email).toLowerCase() }).select('+password');

        if (!user || !user.password) {
          return null;
        }

        const isValidPassword = await bcrypt.compare(String(credentials.password), user.password);

        if (!isValidPassword) {
          return null;
        }

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          image: user.image ?? '',
          credits: user.credits,
          role: user.role,
          plan: user.plan,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.credits = user.credits ?? 0;
        token.role = user.role ?? 'client';
        token.plan = user.plan ?? 'free';
      }

      if (token.id && (!token.role || !token.plan || token.credits === undefined)) {
        await db();
        const dbUser = await User.findById(token.id).lean();

        if (dbUser) {
          token.credits = Number(dbUser.credits ?? 0);
          token.role = dbUser.role ?? 'client';
          token.plan = dbUser.plan ?? 'free';
        }
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id ?? '');
        session.user.credits = Number(token.credits ?? 0);
        session.user.role = (token.role as 'client' | 'freelancer' | 'admin') ?? 'client';
        session.user.plan = (token.plan as 'free' | 'pro') ?? 'free';
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
};

export async function auth() {
  return getServerSession(authOptions);
}
