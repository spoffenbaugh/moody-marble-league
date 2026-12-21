import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** Runs api/scores.ts during `npm run dev`, the way Vercel does when deployed. */
function devApi(): Plugin {
  return {
    name: 'dev-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url?.split('?')[0] !== '/api/scores') return next()
        const { default: handler } = await server.ssrLoadModule('/api/scores.ts')
        const helpers = Object.assign(res, {
          status(code: number) { res.statusCode = code; return helpers },
          json(body: unknown) { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(body)) },
        })
        await handler(req, helpers)
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), devApi()],
})
