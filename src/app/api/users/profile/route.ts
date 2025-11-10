import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

// GET user profile by email
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const user = await db.collection('users').findOne({ email });

    if (!user) {
      return NextResponse.json(null, { status: 200 });
    }

    // Remove _id from response
    const { _id, ...userData } = user;
    return NextResponse.json(userData);
  } catch (error: any) {
    console.error('Error fetching user profile:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user profile', message: error.message },
      { status: 500 }
    );
  }
}

// PUT update user profile
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, ...profileData } = body;

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    
    // Prepare update data
    const updateData: any = {
      ...profileData,
      updatedAt: new Date(),
    };
    
    // Remove undefined fields
    Object.keys(updateData).forEach(key => {
      if (updateData[key] === undefined) {
        delete updateData[key];
      }
    });

    // Use upsert to create if doesn't exist, update if exists
    const result = await db.collection('users').findOneAndUpdate(
      { email },
      { 
        $set: updateData,
        $setOnInsert: {
          email,
          createdAt: new Date(),
        }
      },
      { 
        returnDocument: 'after',
        upsert: true
      }
    );

    if (!result) {
      return NextResponse.json(
        { error: 'Failed to update profile' },
        { status: 500 }
      );
    }

    // Remove _id from response
    const { _id, ...userData } = result;
    return NextResponse.json({
      message: 'Profile updated successfully',
      ...userData
    });
  } catch (error: any) {
    console.error('Error updating user profile:', error);
    return NextResponse.json(
      { error: 'Failed to update user profile', message: error.message },
      { status: 500 }
    );
  }
}

