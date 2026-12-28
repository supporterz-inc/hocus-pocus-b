import { ProfileFeature } from '../features/ProfileFeature.js';
import { KnowledgeRepository } from '../models/knowledge.repository.js';

export function getLevel(count: number) {
  return {
    level: Math.floor(count / 5) + 1,
    exp: (count % 5) * 20,
    remaining: 5 - (count % 5),
  };
}

export async function getProfileController(userId: string, userName: string) {
  const knowledges = await KnowledgeRepository.getByAuthorId(userId);

  const count = knowledges.length;

  return <ProfileFeature knowledges={knowledges} levelInfo={getLevel(count)} userId={userId} userName={userName} />;
}
