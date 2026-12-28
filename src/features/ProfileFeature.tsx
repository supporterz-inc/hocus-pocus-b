import type { Knowledge } from '../models/knowledge.model.js';
import { Layout } from './Layout.js';

interface Props {
  userId: string;
  userName: string;
  knowledges: Knowledge[];
  levelInfo: {
    level: number;
    exp: number;
    remaining: number;
  };
}

export function ProfileFeature({ userId, userName, knowledges, levelInfo }: Props) {
  return (
    <Layout title="プロフィール">
      <a class="text-blue-500" href="/">
        一覧へ戻る
      </a>

      <h1 class="font-bold">{userName} さんのプロフィール</h1>
      <h2 class="font-bold">ID: {userId}</h2>
      {/* レベル・経験値 */}
      <p class="mt-2xs">
        Lv. {levelInfo.level}　｜　EXP {levelInfo.exp} / 100
      </p>
      {/* 経験値バー */}
      <div class="my-2xs grid grid-cols-10 gap-1">
        {Array.from({ length: 10 }, (_, i) => (
          <span class={`h-5 rounded-sm ${i * 10 < levelInfo.exp ? 'bg-emerald-500' : 'bg-violet-100'}`} key={i * 10} />
        ))}
      </div>
      {/* 次のレベルまでの投稿数 */}
      <p>次のレベルまであと{levelInfo.remaining}投稿！</p>
      {/* ステータス */}
      <h2 class="font-bold">ステータス</h2>
      <p>投稿数：{knowledges.length} 件</p>
      <hr class="my-s border-gray-300" />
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
