import 'next-auth';

declare module 'next-auth' {
  interface User {
    credits?: number;
    role?: 'client' | 'freelancer' | 'admin';
    plan?: 'free' | 'pro';
  }

  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      credits?: number;
      role?: 'client' | 'freelancer' | 'admin';
      plan?: 'free' | 'pro';
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    credits?: number;
    role?: 'client' | 'freelancer' | 'admin';
    plan?: 'free' | 'pro';
  }
}
