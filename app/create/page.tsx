import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default function CreatePage() {
  async function createArticle(formData: FormData) {
    'use server';
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect('/auth');

    const title = String(formData.get('title')).trim();
    const summary = String(formData.get('summary')).trim();
    const content = String(formData.get('content')).trim();
    const slug = title.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const { data, error } = await supabase.from('articles').insert({ title, slug, summary, content, author_id: user.id }).select('slug').single();
    if (error) throw new Error(error.message);
    await supabase.from('revisions').insert({ article_id: data.slug ? undefined : undefined });
    redirect(`/wiki/${data.slug}`);
  }

  return <main className="page form-page"><h1>Create an article</h1><form action={createArticle} className="editor-form">
    <label>Article title<input name="title" required placeholder="Enter a descriptive title" /></label>
    <label>Summary<textarea name="summary" rows={3} required placeholder="A short introduction" /></label>
    <label>Article text<textarea name="content" rows={16} required placeholder="Write the full article here..." /></label>
    <button className="primary-button" type="submit">Publish article</button>
  </form></main>;
}
