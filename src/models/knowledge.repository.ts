import { glob, mkdir, readFile, writeFile } from 'node:fs/promises';

import type { Knowledge } from './knowledge.model.js';

async function getAll(): Promise<Knowledge[]> {
  const files = await Array.fromAsync(glob('./storage/**/*.json'));

  const knowledges = await Promise.all(files.map((file) => readFile(file, 'utf-8').then(JSON.parse)));

  return knowledges;
}

async function upsert(knowledge: Knowledge): Promise<void> {
  await mkdir('./storage', { recursive: true });

  await writeFile(
    `./storage/${knowledge.knowledgeId}.json`,
    JSON.stringify(knowledge)
  );
}

async function getByKnowledgeId(id: string): Promise<Knowledge | undefined> {
  const knowledges = await getAll();

  return knowledges.find((knowledge) => knowledge.knowledgeId === id);
}

export const KnowledgeRepository = {
  getByKnowledgeId,

  // biome-ignore lint/suspicious/noExplicitAny: TODO: (学生向け) 実装する
  getByAuthorId: (_: string): Promise<Knowledge[]> => undefined as any,

  getAll,

  upsert,

  // biome-ignore lint/suspicious/noExplicitAny: TODO: (学生向け) 実装する
  deleteByKnowledgeId: (_: string): Promise<void> => undefined as any,
};
