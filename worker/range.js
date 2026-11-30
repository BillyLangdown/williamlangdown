/** Serves a single byte range from a static file. Anything else, including
    several ranges at once, gets the file as the asset server returns it. */
export async function withRange(request, fetchAsset) {
  const headers = new Headers(request.headers)
  headers.delete('range')
  const asset = await fetchAsset(new Request(request.url, { method: request.method, headers }))
  if (asset.status !== 200) return asset

  const out = new Headers(asset.headers)
  out.set('accept-ranges', 'bytes')
  const whole = () => new Response(asset.body, { status: 200, headers: out })

  const match = request.headers.get('range')?.match(/^bytes=(\d*)-(\d*)$/)
  if (request.method !== 'GET' || !match || (!match[1] && !match[2])) return whole()
  // A range of an older copy of the file must not be mixed with this one.
  const ifRange = request.headers.get('if-range')
  if (ifRange && ifRange !== asset.headers.get('etag')) return whole()

  const file = await asset.arrayBuffer()
  const size = file.byteLength
  // "bytes=-500" is the last 500 bytes; "bytes=500-" runs to the end.
  const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]))
  const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1

  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { 'content-range': `bytes */${size}`, 'accept-ranges': 'bytes' } })
  }

  out.set('content-range', `bytes ${start}-${end}/${size}`)
  out.set('content-length', String(end - start + 1))
  return new Response(file.slice(start, end + 1), { status: 206, headers: out })
}
