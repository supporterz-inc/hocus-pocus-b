import { KnowledgeDetailFeature } from '../features/KnowledgeDetailFeature.js';

import { KnowledgeRepository } from '../models/knowledge.repository.js';

export async function getKnowledgeController(id: string, userId: string) {
  const knowledge = await KnowledgeRepository.getByKnowledgeId(id);

  if (!knowledge) return null;

  const canEdit = knowledge.authorId === userId;

  return <KnowledgeDetailFeature canEdit={canEdit} knowledge={knowledge} />;
}
