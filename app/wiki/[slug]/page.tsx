import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const supabase = createClient();
  const { data: article } = await supabase.from('articles').select('*').eq('slug', params.slug).single();

  if (!article) return <main className="page"><h1>Article not found</h1><Link href="/create">Create this article</Link></main>;

  return <main className="wiki-page">
    <aside className="wiki-nav"><h3>Contents</h3><ol><li>Overview</li><li>History</li><li>References</li></ol></aside>
    <article className="wiki-article">
      <div className="article-actions"><Link href={`/edit/${article.id}`}>Edit</Link><span>·</span><Link href={`/history/${article.id}`}>View history</Link></div>
      <h1>{article.title}</h1>
      <p className="lead">{article.summary}</p>
      <div className="body-text">{article.content.split('\n').map((p: string, i: number) => p && <p key={i}>{p}</p>)}</div>
    </article>
  </main>;
}
