import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function ArticlesPage() {
  const supabase = createClient();
  const { data: articles } = await supabase.from('articles').select('title, slug, summary, updated_at').order('title');

  return <main className="page"><h1>All articles</h1><div className="article-list">
    {articles?.map(a => <article key={a.slug}><h2><Link href={`/wiki/${a.slug}`}>{a.title}</Link></h2><p>{a.summary}</p></article>)}
    {!articles?.length && <p className="muted">No articles yet.</p>}
  </div></main>;
}
