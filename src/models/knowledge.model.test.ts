import { afterEach, describe, expect, it, vi } from 'vitest';
import { Knowledge } from './knowledge.model.js';

afterEach(() => {
  vi.useRealTimers();
});

describe('Create Knowledge', () => {
  it('Knowledge が作成できる', () => {
    const title = 'Test Title';
    const content = 'This is a test content.';
    const authorId = 'test-author';
    const knowledge = Knowledge.create(title, content, authorId);

    expect(knowledge.title).toBe(title);
    expect(knowledge.content).toBe(content);
    expect(knowledge.authorId).toBe(authorId);
    expect(knowledge.createdAt).toEqual(knowledge.updatedAt);
  });

  it('空白の本文では Knowledge を作成できない', () => {
    expect(() => Knowledge.create('Test Title', '', 'test-author')).toThrow();
    expect(() => Knowledge.create('Test Title', '   ', 'test-author')).toThrow();
  });
});

describe('Update Knowledge', () => {
  it('Knowledge が更新できる', () => {
    vi.useFakeTimers();

    const original = Knowledge.create('Test Title', 'This is an original content', 'test-author');
    const content = 'This is an updated content.';
    const title = 'New Title';

    vi.advanceTimersByTime(10000);

    const updated = Knowledge.update(original, title, content);

    expect(updated.knowledgeId).toBe(original.knowledgeId);
    expect(updated.content).toBe(content);
    expect(updated.title).toBe(title);
    expect(updated.authorId).toBe(original.authorId);
    expect(updated.createdAt).toEqual(original.createdAt);
    expect(updated.updatedAt).toBeGreaterThan(original.updatedAt);
  });

  it('空白の本文では Knowledge を更新できない', () => {
    const original = Knowledge.create('Test Title', 'This is an original content', 'test-author');

    expect(() => Knowledge.update(original, 'Test Title', '')).toThrow();
    expect(() => Knowledge.update(original, 'Test Title', '   ')).toThrow();

    expect(() => Knowledge.update(original, '', 'Test Content')).toThrow();
    expect(() => Knowledge.update(original, '   ', 'Test Content')).toThrow();
  });
});
