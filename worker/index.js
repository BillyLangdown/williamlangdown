// The Worker's entry point: the OpenNext app, plus byte range support for video.
// Workers static assets answer a Range request with the whole file (200), and
// Safari will not reliably play video from a server that does that.
// wrangler.jsonc sends /videos/* and /business-card.html here ahead of the files.
import app from '../.open-next/worker.js'
import { withRange } from './range.js'

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    if (url.pathname.startsWith('/videos/')) return withRange(request, (r) => env.ASSETS.fetch(r))
    // The business card is a static HTML file. `html_handling: "none"` stops the
    // asset server giving it its short address, so that is done here.
    if (url.pathname === '/business-card') return env.ASSETS.fetch(new Request(new URL('/business-card.html', url), request))
    if (url.pathname === '/business-card.html') return Response.redirect(new URL(`/business-card${url.search}`, url), 307)
    return app.fetch(request, env, ctx)
  },
}

export default worker
