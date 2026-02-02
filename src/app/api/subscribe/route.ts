import { NextRequest, NextResponse } from 'next/server';

// In-memory store for email subscriptions
// In production, this would be a database
const subscribers = new Set<string>();

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    // Validate email exists
    if (!email) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Email is required' 
        },
        { status: 400 }
      );
    }

    // Validate email format
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Invalid email format' 
        },
        { status: 400 }
      );
    }

    // Normalize email (lowercase)
    const normalizedEmail = email.toLowerCase().trim();

    // Check if already subscribed
    if (subscribers.has(normalizedEmail)) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'This email is already subscribed' 
        },
        { status: 409 }
      );
    }

    // Store the email
    subscribers.add(normalizedEmail);

    // Return success response
    return NextResponse.json(
      { 
        success: true, 
        message: 'Successfully subscribed!',
        email: normalizedEmail
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Subscription error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Internal server error' 
      },
      { status: 500 }
    );
  }
}

// Optional: GET endpoint to retrieve subscriber count (for demo purposes)
export async function GET() {
  return NextResponse.json({
    success: true,
    subscriberCount: subscribers.size
  });
}
