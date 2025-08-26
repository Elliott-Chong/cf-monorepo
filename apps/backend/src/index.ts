import { Hono } from 'hono';

const app = new Hono();

app.get('/', (c) => {
	const meow = { hello: 'world' };
	return c.text('Hello Hono!');
});

export default app;
