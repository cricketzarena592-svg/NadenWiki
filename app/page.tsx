import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export const revalidate = 30;

export default async function Home() {
  const supabase = createClient();
  const { data: articles } = await supabase
    .from('articles')
    .select('title, slug, summary, updated_at')
    .order('updated_at', { ascending: false })
    .limit(6);

  return (
    <main>
      <section className="hero">
        <p className="eyebrow">THE FREE KNOWLEDGE PROJECT</p>
        <h1>Explore. Learn. Create.</h1>
        <p>NadenWiki is a collaborative encyclopedia built and maintained by people like you.</p>
        <form className="search" action="/search">
          <input name="q" placeholder="Search NadenWiki" aria-label="Search" />
          <button type="submit">Search</button>
        </form>
      </section>

      <section className="content-grid">
        <div>
          <div className="section-heading"><h2>Featured articles</h2><Link href="/articles">View all →</Link></div>
          <div className="article-grid">
            {articles?.map((article) => (
              <article className="article-card" key={article.slug}>
                <span className="category">ENCYCLOPEDIA</span>
                <h3><Link href={`/wiki/${article.slug}`}>{article.title}</Link></h3>
                <p>{article.summary || 'Explore this community-written article.'}</p>
                <small>Updated {new Date(article.updated_at).toLocaleDateString()}</small>
              </article>
            ))}
            {!articles?.length && <EmptyState />}
          </div>
        </div>
        <aside className="sidebar">
          <h2>Contribute</h2>
          <p>Knowledge grows when it is shared.</p>
          <Link className="primary-button" href="/create">Create an article</Link>
          <div className="stats"><div><strong>{articles?.length || 0}</strong><span>Articles shown</span></div><div><strong>Open</strong><span>For everyone</span></div></div>
        </aside>
      </section>
    </main>
  );
}

function EmptyState() {
  return <div className="empty"><h3>The encyclopedia is ready</h3><p>Be the first person to create an article.</p></div>;
}
