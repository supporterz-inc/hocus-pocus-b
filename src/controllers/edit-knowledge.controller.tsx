import { KnowledgeEditFeature } from '../features/KnowledgeEditFeature.js';
import { Knowledge } from '../models/knowledge.model.js';
import { KnowledgeRepository } from '../models/knowledge.repository.js';
import { getEditableKnowledge } from './util.controller.js';

export async function getEditKnowledgeController(id: string, userId: string) {
  const knowledge = await getEditableKnowledge(id, userId);

  if (!knowledge) return null;

  return <KnowledgeEditFeature knowledge={knowledge} />;
}

export async function updateKnowledgeController(id: string, title: string, content: string, userId: string) {
  const original = await getEditableKnowledge(id, userId);

  if (!original) return null;

  if (title.trim() === '' || content.trim() === '') {
    return {
      status: 'invalid' as const,
      page: (
        <KnowledgeEditFeature error="タイトルと本文は空白にできません" knowledge={{ ...original, title, content }} />
      ),
    };
  }

  const updated = Knowledge.update(original, title, content);

  await KnowledgeRepository.upsert(updated);

  return { status: 'updated' as const };
}
