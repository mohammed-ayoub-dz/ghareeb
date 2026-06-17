import { NextRequest, NextResponse } from 'next/server';
import { SignJWT } from 'jose';
import { cookies } from 'next/headers';
import argon2 from 'argon2';

const ADMIN = process.env.ADMIN;
const rawHash = process.env.PASSWORD || '';
const PASSWORD_HASH = rawHash.trim().replace(/^"|"$/g, '');
const JWT_SECRET = process.env.JWT_SECRET;
  console.log(PASSWORD_HASH);

if (!ADMIN || !PASSWORD_HASH || !JWT_SECRET) {
  throw new Error('Missing required environment variables: ADMIN, PASSWORD, JWT_SECRET');
}


if (!PASSWORD_HASH.startsWith('$')) {
  throw new Error('PASSWORD hash must start with "$". Please check your .env file.');
}


export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: 'يجب إدخال اسم المستخدم وكلمة المرور' },
        { status: 400 }
      );
    }

    if (username !== ADMIN) {
      return NextResponse.json(
        { error: 'بيانات الدخول غير صحيحة' },
        { status: 401 }
      );
    }

    const isPasswordValid = await argon2.verify(PASSWORD_HASH as string, password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { error: 'بيانات الدخول غير صحيحة' },
        { status: 401 }
      );
    }

    const secret = new TextEncoder().encode(JWT_SECRET);
    const token = await new SignJWT({ username, role: 'admin' })
      .setProtectedHeader({ alg: 'HS256' })
      .setIssuedAt()
      .setExpirationTime('2h')
      .sign(secret);

    const cookieStore = await cookies();
    cookieStore.set('session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 2,
      path: '/',
    });

    return NextResponse.json({
      success: true,
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'حدث خطأ داخلي في الخادم' },
      { status: 500 }
    );
  }
}
