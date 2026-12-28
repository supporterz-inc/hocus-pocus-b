import { KnowledgeListFeature } from '../features/KnowledgeListFeature.js';
import type { Knowledge } from '../models/knowledge.model.js';
import { KnowledgeRepository } from '../models/knowledge.repository.js';

function getRank(count: number): string {
  if (count >= 10) return '大賢者';
  if (count >= 3) return '魔術師';
  return '見習い魔法使い';
}

let todaysSelection:
  | {
      date: string;
      knowledgeId: string;
    }
  | undefined;

function getTodaysKnowledge(knowledges: Knowledge[]): Knowledge | undefined {
  const today = new Date().toLocaleDateString('sv-SE', {
    timeZone: 'Asia/Tokyo',
  });

  if (todaysSelection && todaysSelection.date === today) {
    return knowledges.find((k) => k.knowledgeId === todaysSelection?.knowledgeId);
  }

  if (knowledges.length === 0) return undefined;

  const seed = Number(today.replaceAll('-', ''));

  const sorted = [...knowledges].sort((a, b) => a.knowledgeId.localeCompare(b.knowledgeId));

  const selected = sorted[seed % sorted.length];

  if (!selected) return undefined;

  todaysSelection = {
    date: today,
    knowledgeId: selected.knowledgeId,
  };

  return selected;
}

export async function getAllKnowledgesController(userName: string, userId: string) {
  const knowledges = await KnowledgeRepository.getAll();
  const count = knowledges.filter((k) => k.authorId === userId).length;

  return (
    <KnowledgeListFeature
      knowledge={getTodaysKnowledge(knowledges)}
      knowledges={knowledges}
      rank={getRank(count)}
      userName={userName}
    />
  );
}
