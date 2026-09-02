import { getWebflowArticles } from '@/lib/webflow';
import App from './App';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const articles = await getWebflowArticles();

  return <App initialArticles={articles} />;
}
