import { createClient } from '@/lib/supabase/server';

export default async function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = searchParams.q || '';
  const supabase = createClient();
  const { data: articles } = await supabase.from('articles').select('title, slug, summary').or(`title.ilike.%${q}%,summary.ilike.%${q}%`).limit(50);

  return <main className="page"><h1>Search results</h1>{q && <p className="muted">Results for “{q}”</p>}<div className="article-list">
    {articles?.map(a => <article key={a.slug}><h2><a href={`/wiki/${a.slug}`}>{a.title}</a></h2><p>{a.summary}</p></article>)}
  </div></main>;
}
