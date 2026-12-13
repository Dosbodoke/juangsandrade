// Static assets normally return the entire video even for a Range request.
// Only the small, fixed portfolio MP4 runs through this handler.
export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/og/portfolio.mp4") return env.ASSETS.fetch(request);

    const headers = new Headers(request.headers);
    headers.delete("Range");
    const asset = await env.ASSETS.fetch(new Request(request, { headers }));
    if (asset.status !== 200) return asset;

    const response = new Response(asset.body, asset);
    response.headers.set("Accept-Ranges", "bytes");
    const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get("Range") ?? "");
    if (request.method !== "GET" || !range || (!range[1] && !range[2])) return response;

    const bytes = await response.arrayBuffer();
    const size = bytes.byteLength;
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    const partial = response.headers;
    partial.delete("Content-Length");
    if (start > end) {
      partial.set("Content-Range", `bytes */${size}`);
      return new Response(null, { status: 416, headers: partial });
    }
    partial.set("Content-Range", `bytes ${start}-${end}/${size}`);
    return new Response(bytes.slice(start, end + 1), { status: 206, headers: partial });
  },
};
