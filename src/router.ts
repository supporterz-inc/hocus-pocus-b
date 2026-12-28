import { Hono } from 'hono';
import { createKnowledgeController } from './controllers/create-knowledge.controller.js';
import { deleteKnowledgeController } from './controllers/delete-knowledge.controller.js';
import { getEditKnowledgeController, updateKnowledgeController } from './controllers/edit-knowledge.controller.js';
import { getAllKnowledgesController } from './controllers/get-all-knowledges.controller.js';
import { getKnowledgeController } from './controllers/get-knowledge.controller.js';
import { getNewKnowledgeController } from './controllers/get-new-knowledge.controller.js';
import { getProfileController } from './controllers/get-profile-controller.js';

export interface Variables {
  /**
   * Signed-in User の一意な ID
   */
  userId: string;

  /**
   * Signed-in User の名前 (重複する可能性あり)
   */
  userName: string;
}

export const router = new Hono<{ Variables: Variables }>();

router.get('/', (ctx) => {
  // MEMO: `ctx.get(keyof Variables)` によって、必要に応じて値を利用できる
  const userId = ctx.get('userId');
  const userName = ctx.get('userName');
  const keyword = ctx.req.query('keyword') ?? '';

  console.log(`Signed-in : ${userName} (${userId})`);

  // MEMO: Controller は Context を直接受け取らず、必要な情報のみを引数に受け取る
  return ctx.html(getAllKnowledgesController(userName, userId, keyword));
});

router.get('/new', (ctx) => ctx.html(getNewKnowledgeController()));

router.post('/new', async (ctx) => {
  const body = await ctx.req.parseBody();

  const rawTitle = body['title'];
  const title = typeof rawTitle === 'string' ? rawTitle : '';

  if (title.trim() === '') {
    return ctx.html(getNewKnowledgeController('ナレッジのタイトルは空白にできません'));
  }

  const rawContent = body['content'];
  const content = typeof rawContent === 'string' ? rawContent : '';

  if (content.trim() === '') {
    return ctx.html(getNewKnowledgeController('ナレッジの本文は空白にできません'));
  }

  await createKnowledgeController(title, content, ctx.get('userId'));

  return ctx.redirect('/');
});

router.get('/knowledges/:id', async (ctx) => {
  const page = await getKnowledgeController(ctx.req.param('id'), ctx.get('userId'));

  if (page === null) return ctx.notFound();

  return ctx.html(page);
});

router.get('/knowledges/:id/edit', async (ctx) => {
  const page = await getEditKnowledgeController(ctx.req.param('id'), ctx.get('userId'));

  if (page === null) return ctx.notFound();

  return ctx.html(page);
});

router.post('/knowledges/:id/edit', async (ctx) => {
  const id = ctx.req.param('id');
  const body = await ctx.req.parseBody();

  const title = typeof body['title'] === 'string' ? body['title'] : '';

  const content = typeof body['content'] === 'string' ? body['content'] : '';

  const result = await updateKnowledgeController(id, title, content, ctx.get('userId'));

  if (result === null) return ctx.notFound();

  if (result.status === 'invalid') {
    return ctx.html(result.page, 400);
  }

  return ctx.redirect(`/knowledges/${encodeURIComponent(id)}`, 303);
});

router.post('/knowledges/:id/delete', async (ctx) => {
  // 本人確認して削除する
  const deleted = await deleteKnowledgeController(ctx.req.param('id'), ctx.get('userId'));

  // 記事がない、または他人の記事
  if (!deleted) return ctx.notFound();

  // 一覧表示に戻る
  return ctx.redirect('/?deleted=true', 303);
});

router.get('/profile', async (ctx) => {
  const userId = ctx.get('userId');
  const userName = ctx.get('userName');

  return ctx.html(await getProfileController(userId, userName));
});
