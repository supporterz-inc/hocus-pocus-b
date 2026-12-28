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

export function getGreeting(hour: number) {
  if (hour >= 5 && hour < 11) return { text: 'おはようございます', color: 'bg-yellow-100' };
  if (hour >= 11 && hour < 18) return { text: 'こんにちは', color: 'bg-blue-100' };
  return { text: 'こんばんは', color: 'bg-gray-200' };
}

function searchKnowledges(knowledges: Knowledge[], keyword: string) {
  const searchWord = keyword.trim().toLowerCase();

  return knowledges.filter((k) => (k.title ?? '').toLowerCase().includes(searchWord));
}

export async function getAllKnowledgesController(userName: string, userId: string, keyword: string = '') {
  const knowledges = await KnowledgeRepository.getAll();
  const count = knowledges.filter((k) => k.authorId === userId).length;
  const filteredKnowledges = searchKnowledges(knowledges, keyword);

  return (
    <KnowledgeListFeature
      greeting={getGreeting(new Date().getHours())}
      keyword={keyword}
      knowledge={getTodaysKnowledge(knowledges)}
      knowledges={filteredKnowledges}
      rank={getRank(count)}
      userName={userName}
    />
  );
}
