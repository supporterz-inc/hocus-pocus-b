import { raw } from 'hono/html';
import type { Knowledge } from '../models/knowledge.model.js';
import { Layout } from './Layout.js';

interface Props {
  userName: string;
  knowledges: Knowledge[];
  knowledge: Knowledge | undefined;
  rank: string;
  keyword: string;

  greeting: {
    text: string;
    color: string;
  };
}

export function KnowledgeListFeature({ userName, knowledges, knowledge, rank, greeting, keyword }: Props) {
  return (
    <Layout title="ナレッジ一覧">
      <p class={`p-2xs ${greeting.color}`}>
        {greeting.text}{' '}
        <a class="text-blue-500 font-bold hover:underline" href="/profile">
          {rank}
          {userName}
        </a>{' '}
        さん
      </p>
      <h2>
        本日の呪文：
        {knowledge ? (
          <a
            class="text-blue-500 underline underline-offset-4"
            href={`/knowledges/${encodeURIComponent(knowledge.knowledgeId)}`}
          >
            {knowledge.title?.trim() || '無題'}
          </a>
        ) : (
          'まだ呪文がありません'
        )}
      </h2>
      <p>
        <a class="text-blue-500" href="/new">
          ナレッジを作成する
        </a>
      </p>
      {/* キーワード検索 */}
      <form action="/" class="my-s flex gap-2xs" method="get">
        <input
          aria-label="タイトルを検索"
          class="min-w-0 flex-1 rounded border border-gray-300 p-2xs"
          name="keyword"
          placeholder="呪文を検索する"
          type="search"
          value={keyword}
        />

        <button class="rounded bg-blue-500 px-s py-2xs text-white" type="submit">
          検索
        </button>
      </form>
      {/* 検索結果の件数 */}
      {keyword.trim() && (
        <div class="mb-s">
          <p class="font-bold">
            「{keyword}」の検索結果：{knowledges.length}件
          </p>

          <a class="text-blue-500 hover:underline" href="/">
            検索を解除する
          </a>
        </div>
      )}
      {knowledges.length ? (
        <ul>
          {knowledges.map((knowledge) => (
            <li class="wrap-anywhere" key={knowledge.knowledgeId}>
              <a
                class="block py-2xs text-blue-500 underline underline-offset-4"
                href={`/knowledges/${encodeURIComponent(knowledge.knowledgeId)}`}
              >
                {knowledge.title?.trim() || '無題'}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <ul>
          <li>投稿済みのナレッジは 0 件です</li>
        </ul>
      )}
      <script>
        {raw(`
        const params = new URLSearchParams(window.location.search);

        if (params.get('deleted') === 'true') {
          window.history.replaceState({}, '', '/');

          alert('おきのどくですが ぼうけんのしょは きえてしまいました。');
        }
      `)}
      </script>
    </Layout>
  );
}
