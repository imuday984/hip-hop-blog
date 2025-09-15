// app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from 'next/link'; // Pehle se hoga
import AuthProvider from '@/components/AuthProvider'; // Pehle se import hoga
import AuthButtons from '@/components/AuthButtons'; // Isko naya import karna hai!
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Hip-Hop Ki Public",
  description: "Asli Khabar, Haq Se!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider> {/* Poora app authentication provider ke andar */}
          
          <nav className="bg-gradient-to-r from-zinc-950 to-black text-white p-4 shadow-lg"> {/* Styling mein thoda upgrade */}
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
              <Link href="/" className="text-3xl font-extrabold tracking-wide hover:text-yellow-400 transition-colors">Hip-Hop Ki Public</Link>
              
              <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6"> {/* Navigation links and auth buttons */}
                <div className="flex space-x-4">
                  <Link href="/" className="hover:text-gray-400 text-lg font-medium">Home</Link>
                  <Link href="/posts" className="hover:text-gray-400 text-lg font-medium">Posts</Link>
                  <Link href="/about" className="hover:text-gray-400 text-lg font-medium">About</Link>
                </div>
                
                <AuthButtons /> {/* APNA NAWAB KA BUTTON YAHAIN HAI! */}
              </div>
            </div>
          </nav>
          
          {children}

        </AuthProvider>
      </body>
    </html>
  );
}