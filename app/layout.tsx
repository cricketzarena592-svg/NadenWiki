import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'NadenWiki',
  description: 'A community-built encyclopedia'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <div className="brand"><Link href="/"><span className="logo">W</span><strong>NadenWiki</strong></Link></div>
          <nav>
            <Link href="/articles">Browse</Link>
            <Link href="/create">Create article</Link>
            <Link href="/auth">Sign in</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
