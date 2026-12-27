import { KnowledgeEditFeature } from '../features/KnowledgeEditFeature.js';
import { KnowledgeRepository } from '../models/knowledge.repository.js';

async function getEditableKnowledge(id: string, userId: string) {
  const knowledge = await KnowledgeRepository.getByKnowledgeId(id);

  if (!knowledge) return null;

  if (knowledge.authorId !== userId) return null;

  return knowledge;
}

export async function getEditKnowledgeController(id: string, userId: string) {
  const knowledge = await getEditableKnowledge(id, userId);

  if (!knowledge) return null;

  return <KnowledgeEditFeature knowledge={knowledge} />;
}

export async function deleteKnowledgeController(id: string, userId: string) {
  // 記事を探して、本人のものか確認する
  const knowledge = await getEditableKnowledge(id, userId);

  // 記事がない、または他人の記事なら削除しない
  if (!knowledge) return false;

  // storage のファイルを削除する
  await KnowledgeRepository.deleteByKnowledgeId(knowledge.knowledgeId);

  // 削除できたことを router に伝える
  return true;
}
