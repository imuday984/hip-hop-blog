// components/AuthButtons.tsx
'use client'; // Client-side code hai, batana zaroori hai

import { useSession, signIn, signOut } from 'next-auth/react'; // NextAuth ke hooks import kiye
import Image from 'next/image'; // Profile picture ke liye

export default function AuthButtons() {
  const { data: session, status } = useSession(); // useSession hook se user ka status aur data mila

  // Agar session load ho raha hai (initial check), toh loader dikhao
  if (status === 'loading') {
    return (
      <div className="flex items-center space-x-2">
        <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
        <span className="text-sm">Loading...</span>
      </div>
    );
  }

  // Agar user logged in hai
  if (session) {
    return (
      <div className='flex items-center space-x-3'>
        {/* User ka naam dikhao */}
        <p className="text-white text-md font-semibold hidden md:block">Welcome, <span className="text-yellow-400">{session.user?.name || "Homie"}</span></p>
        
        {/* Profile picture (agar hai) */}
        {session.user?.image && (
          <Image
            src={session.user.image}
            alt="User profile"
            width={30}
            height={30}
            className="rounded-full border border-gray-400"
          />
        )}
        
        {/* Logout button */}
        <button 
          onClick={() => signOut({ callbackUrl: '/' })} // Sign out hone ke baad home page pe bhejo
          className='bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors'
        >
          Sign Out
        </button>
      </div>
    );
  }

  // Agar user logged in nahi hai
  return (
    <button 
      onClick={() => signIn()} // Sign In ke liye popup kholo
      className='bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-colors'
    >
      Sign In
    </button>
  );
}