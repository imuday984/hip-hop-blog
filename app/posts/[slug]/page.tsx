import { POSTS } from '@/lib/data';
import { notFound } from 'next/navigation';

// Ye component URL se 'slug' lega
export default function PostDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  
  // URL ke slug se apna post dhoondo
  const post = POSTS.find((p) => p.slug === slug);

  // Agar post nahi mila toh 404 dikhao
  if (!post) {
    notFound();
  }

  return (
    <div className="bg-zinc-900 text-white min-h-screen p-8">
      <h1 className="text-5xl font-bold mb-4">{post.title}</h1>
      <p className="text-lg whitespace-pre-line">{post.content}</p>
    </div>
  );
}