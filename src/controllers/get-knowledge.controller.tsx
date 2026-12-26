import { KnowledgeDetailFeature } from '../features/KnowledgeDetailFeature.js';

import { KnowledgeRepository } from '../models/knowledge.repository.js';

export async function getKnowledgeController(id: string) {
  const knowledge = await KnowledgeRepository.getByKnowledgeId(id);

  if (!knowledge) return null;

  return <KnowledgeDetailFeature knowledge={knowledge} />;
}
