import type { Knowledge } from '../models/knowledge.model.js';
import { Layout } from './Layout.js';

interface Props {
  knowledge: Knowledge;
  error?: string;
}

export function KnowledgeEditFeature({ knowledge, error }: Props) {
  const detailUrl = `/knowledges/${encodeURIComponent(knowledge.knowledgeId)}`;

  return (
    <Layout title="ナレッジ編集">
      <a class="text-blue-500" href={detailUrl}>
        詳細へ戻る
      </a>

      <h1 class="font-bold">ナレッジを編集する</h1>

      {error ? <p class="text-red-500">{error}</p> : null}

      <form action={`${detailUrl}/edit`} method="post">
        <label class="block" for="title">
          タイトル
        </label>

        <input
          class="mt-2xs w-full border border-gray-300 p-2xs"
          id="title"
          name="title"
          type="text"
          value={knowledge.title ?? ''}
        />

        <label class="block" for="content">
          本文
        </label>

        <textarea class="mt-2xs w-full border border-gray-300 p-2xs" id="content" name="content" rows={12}>
          {knowledge.content}
        </textarea>

        <button class="mt-s bg-blue-500 px-s py-2xs text-white" type="submit">
          更新する
        </button>
      </form>
      {/* delete */}
      <details class="mt-s">
        <summary class="text-red-500">消し去る</summary>
        <form action={`${detailUrl}/delete`} method="post">
          <p>この記事は元に戻せません。削除しますか？</p>
          <button class="bg-red-500 px-s py-2xs text-white" type="submit">
            消失の呪文を唱える
          </button>
        </form>
      </details>
      {/* delete */}
    </Layout>
  );
}
