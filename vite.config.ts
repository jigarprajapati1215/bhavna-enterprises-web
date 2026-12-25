import { Readable } from 'node:stream'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Serves api/chat.ts during development, the way Vercel does in production. */
const chatApi = (): Plugin => ({
  name: 'chat-api',
  apply: 'serve',
  configureServer(server) {
    // Server-side only: these are never exposed to the browser code.
    Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), 'ANTHROPIC_'));

    server.middlewares.use('/api/chat', async (req, res, next) => {
      if (req.method !== 'POST') return next();
      try {
        const chunks: Buffer[] = [];
        for await (const chunk of req) chunks.push(chunk);
        const { POST } = await server.ssrLoadModule('/api/chat.ts');
        const response: Response = await POST(
          new Request(`http://${req.headers.host}/api/chat`, {
            method: 'POST',
            headers: {
              'x-forwarded-host': req.headers.host ?? '',
              origin: req.headers.origin ?? '',
            },
            body: Buffer.concat(chunks),
          }),
        );
        res.writeHead(response.status, Object.fromEntries(response.headers));
        const body = Readable.fromWeb(response.body as Parameters<typeof Readable.fromWeb>[0]);
        res.on('close', () => body.destroy());
        body.on('error', () => res.end()).pipe(res);
      } catch (error) {
        next(error);
      }
    });
  },
});

// https://vite.dev/config/
export default defineConfig(async ({ mode }) => {
  const plugins = [react(), tailwindcss(), chatApi()];
  try {
    // @ts-ignore
    const m = await import('./.vite-source-tags.js');
    plugins.push(m.sourceTags());
  } catch {}

  const env = loadEnv(mode, process.cwd(), ['VITE_', 'NEXT_PUBLIC_']);
  const processEnvDefines: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    processEnvDefines[`process.env.${key}`] = JSON.stringify(value);
  }

  return {
    plugins,
    server: { host: true, allowedHosts: true as const },
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    define: processEnvDefines,
    build: {
      chunkSizeWarningLimit: 700,
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            icons: ['lucide-react'],
          },
        },
      },
    },
  };
})
