import { KnowledgeCreateFeature } from '../features/KnowledgeCreateFeature.js';

export function getNewKnowledgeController(error: string | null = null) {
  return <KnowledgeCreateFeature error={error} />;
}
