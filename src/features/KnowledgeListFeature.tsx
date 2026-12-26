import type { Knowledge } from '../models/knowledge.model.js';
import { Layout } from './Layout.js';

interface Props {
  userName: string;
  knowledges: Knowledge[];
}

export function KnowledgeListFeature({ userName, knowledges }: Props) {
  return (
    <Layout title="ナレッジ一覧">
      <p>
        こんにちは <span class="text-blue-500 font-bold">{userName}</span> さん
      </p>
      <p>
        <a class="text-blue-500" href="/new">
          ナレッジを作成する
        </a>
      </p>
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
    </Layout>
  );
}
