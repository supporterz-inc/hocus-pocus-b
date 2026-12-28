import { glob, mkdir, readFile, unlink, writeFile } from 'node:fs/promises';

import type { Knowledge } from './knowledge.model.js';

async function getAll(): Promise<Knowledge[]> {
  const files = await Array.fromAsync(glob('./storage/**/*.json'));

  const knowledges = await Promise.all(files.map((file) => readFile(file, 'utf-8').then(JSON.parse)));

  return knowledges;
}

async function upsert(knowledge: Knowledge): Promise<void> {
  await mkdir('./storage', { recursive: true });

  await writeFile(`./storage/${knowledge.knowledgeId}.json`, JSON.stringify(knowledge));
}

async function getByKnowledgeId(id: string): Promise<Knowledge | undefined> {
  const knowledges = await getAll();

  return knowledges.find((knowledge) => knowledge.knowledgeId === id);
}

async function getByAuthorId(id: string): Promise<Knowledge[]> {
  const knowledges = await getAll();

  return knowledges.filter((knowledge) => knowledge.authorId === id);
}

async function deleteByKnowledgeId(id: string): Promise<void> {
  await unlink(`./storage/${id}.json`);
}

export const KnowledgeRepository = {
  getByKnowledgeId,

  getByAuthorId,

  getAll,

  upsert,

  deleteByKnowledgeId,
};
