import { raw } from 'hono/html';
import MarkdownIt from 'markdown-it';

import type { Knowledge } from '../models/knowledge.model.js';

import { Layout } from './Layout.js';

const markdown = new MarkdownIt({
  html: false,
});

interface Props {
  knowledge: Knowledge;
  canEdit: boolean;
}

export function KnowledgeDetailFeature({ knowledge, canEdit }: Props) {
  const title = knowledge.title?.trim() || '無題';

  return (
    <Layout title={title}>
      <a class="text-blue-500" href="/">
        ← 一覧へ戻る
      </a>
      {canEdit ? (
        <a class="text-blue-500" href={`/knowledges/${encodeURIComponent(knowledge.knowledgeId)}/edit`}>
          編集する
        </a>
      ) : null}
      <article>
        <h1 class="my-s wrap-anywhere text-2xl font-bold">{title}</h1>

        <div class="knowledge-body">{raw(markdown.render(knowledge.content))}</div>
      </article>
    </Layout>
  );
}
