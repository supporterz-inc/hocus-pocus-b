import { Hono } from 'hono';
import { createKnowledgeController } from './controllers/create-knowledge.controller.js';
import { getAllKnowledgesController } from './controllers/get-all-knowledges.controller.js';
import { getKnowledgeController } from './controllers/get-knowledge.controller.js';
import { getNewKnowledgeController } from './controllers/get-new-knowledge.controller.js';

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
  console.log(`Signed-in : ${userName} (${userId})`);

  // MEMO: Controller は Context を直接受け取らず、必要な情報のみを引数に受け取る
  return ctx.html(getAllKnowledgesController(userName));
});

router.get('/knowledges/:id', async (ctx) => {
  const page = await getKnowledgeController(ctx.req.param('id'));

  if (page === null) return ctx.notFound();

  return ctx.html(page);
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
