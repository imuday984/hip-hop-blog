import Link from 'next/link';
import { POSTS } from '@/lib/data'; // Apne data ko import kiya

export default function PostsPage() {
  const posts = POSTS; // Saare posts ek variable mein le liye

  return (
    <div className="bg-zinc-900 text-white min-h-screen p-8">
      <h1 className="text-5xl font-bold mb-8">Latest Posts</h1>
      
      <div className="grid gap-4">
        {posts.map((post) => (
          <Link 
            href={`/posts/${post.slug}`} // Har post ka alag link
            key={post.slug} 
            className="block p-4 bg-zinc-800 rounded-lg hover:bg-zinc-700 transition-colors"
          >
            <h2 className="text-2xl font-bold">{post.title}</h2>
          </Link>
        ))}
      </div>
    </div>
  );
}