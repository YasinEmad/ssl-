import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();

  console.log('Login attempt:', { email, password });

  // Simple validation - in real app, check against database
  if (email === 'user@example.com' && password === 'password123') {
    // In a real app, generate a proper JWT token
    const token = 'demo-token-' + Date.now();
    return NextResponse.json({
      success: true,
      message: 'Login successful',
      token: token
    });
  } else {
    return NextResponse.json({ success: false, message: 'Invalid credentials' }, { status: 401 });
  }
}