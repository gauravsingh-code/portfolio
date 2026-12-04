import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const SMTP_KEYS = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'MAIL_TO']

// Serves api/contact.ts at /api/contact during `npm run dev`, the same way Vercel does in production.
function contactApi(): Plugin {
  return {
    name: 'contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        try {
          // Re-read .env / .env.local on every request, so edits apply without restarting the server
          // and removed values don't linger. Only the server sees these (never VITE_-prefixed).
          const env = loadEnv(server.config.mode, server.config.envDir || process.cwd(), '')
          for (const key of SMTP_KEYS) {
            if (env[key]) process.env[key] = env[key]
            else delete process.env[key]
          }

          const chunks: Buffer[] = []
          for await (const chunk of req) chunks.push(chunk as Buffer)
          const request = new Request(`http://localhost${req.originalUrl ?? req.url}`, {
            method: req.method,
            headers: req.headers as Record<string, string>,
            body: req.method === 'GET' || req.method === 'HEAD' ? undefined : Buffer.concat(chunks),
          })
          const mod = await server.ssrLoadModule('/api/contact.ts')
          const response: Response =
            req.method === 'POST' ? await mod.POST(request) : new Response('Method Not Allowed', { status: 405 })
          res.statusCode = response.status
          response.headers.forEach((value, key) => res.setHeader(key, value))
          res.end(Buffer.from(await response.arrayBuffer()))
        } catch (err) {
          console.error(err)
          res.statusCode = 500
          res.end(JSON.stringify({ error: 'Server error.' }))
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), contactApi()],
})
