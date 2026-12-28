import { KnowledgeListFeature } from '../features/KnowledgeListFeature.js';
import { KnowledgeRepository } from '../models/knowledge.repository.js';

function getRank(count: number): string {
  if (count >= 10) return '大賢者';
  if (count >= 3) return '魔術師';
  return '見習い魔法使い';
}

export async function getAllKnowledgesController(userName: string, userId: string) {
  const knowledges = await KnowledgeRepository.getAll();
  const count = knowledges.filter((k) => k.authorId === userId).length;

  return <KnowledgeListFeature knowledges={knowledges} rank={getRank(count)} userName={userName} />;
}
