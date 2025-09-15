import { POSTS } from '@/lib/data';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // Simple, bas apne saare posts ko JSON format mein return kar do
  return NextResponse.json(POSTS);
}