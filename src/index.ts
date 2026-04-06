import { Elysia } from 'elysia';
import { db } from './db';
import { users } from './db/schema';

const app = new Elysia()
  .get('/', () => 'Hello Vibe Coding!')
  .get('/users', async () => {
    try {
      const result = await db.select().from(users);
      return result;
    } catch (error) {
      console.error(error);
      return { error: 'Database connection failed' };
    }
  })
  .listen(process.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
