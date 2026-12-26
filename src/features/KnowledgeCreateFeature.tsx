import { Layout } from './Layout.js';

interface Props {
  error: string | null;
}

export function KnowledgeCreateFeature({ error }: Props) {
  return (
    <Layout title="ナレッジ作成">
      <p>
        <a class="text-blue-500" href="/">
          一覧へ戻る
        </a>
      </p>
      <h1 class="font-bold">ナレッジを作成する</h1>
      <p class="text-gray-600">Markdown 形式で本文を記述できます</p>
      {error == null ? null : <p class="text-red-500">{error}</p>}
      <form action="/new" method="post">
        <label class="block" for="content">
          タイトル
        </label>
        <input class="mt-2xs w-full border border-gray-300 p-2xs" id="title" name="title" type="text" />
        <label class="block" for="content">
          本文
        </label>
        <textarea class="mt-2xs w-full border border-gray-300 p-2xs" id="content" name="content" rows={12} />
        <button class="mt-s bg-blue-500 px-s py-2xs text-white" type="submit">
          作成する
        </button>
      </form>
    </Layout>
  );
}
