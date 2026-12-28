import { ProfileFeature } from '../features/ProfileFeature.js';
import { KnowledgeRepository } from '../models/knowledge.repository.js';

export async function getProfileController(userId: string, userName: string) {
  const knowledges = await KnowledgeRepository.getByAuthorId(userId);

  return <ProfileFeature knowledges={knowledges} userId={userId} userName={userName} />;
}
