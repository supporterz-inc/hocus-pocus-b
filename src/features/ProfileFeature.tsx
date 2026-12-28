import type { Knowledge } from '../models/knowledge.model.js';
import { Layout } from './Layout.js';

interface Props {
  userId: string;
  userName: string;
  knowledges: Knowledge[];
}

export function ProfileFeature({ userId, userName, knowledges }: Props) {
  return (
    <Layout title="プロフィール">
      <a class="text-blue-500" href="/">
        一覧へ戻る
      </a>

      <h1 class="font-bold">{userName} さんのプロフィール</h1>
      <h2 class="font-bold">ID: {userId}</h2>

      <p>投稿数：{knowledges.length} 件</p>
      <h2 class="font-bold">投稿したナレッジ</h2>

      {knowledges.length ? (
        <ul>
          {knowledges.map((knowledge) => (
            <li key={knowledge.knowledgeId}>
              <a
                class="text-blue-500 hover:underline"
                href={`/knowledges/${encodeURIComponent(knowledge.knowledgeId)}`}
              >
                {knowledge.title?.trim() || '無題'}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p>まだナレッジを投稿していません。</p>
      )}
    </Layout>
  );
}
