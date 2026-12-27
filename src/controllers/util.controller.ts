import { KnowledgeRepository } from '../models/knowledge.repository.js';

export async function getEditableKnowledge(id: string, userId: string) {
  const knowledge = await KnowledgeRepository.getByKnowledgeId(id);

  if (!knowledge) return null;

  if (knowledge.authorId !== userId) return null;

  return knowledge;
}
