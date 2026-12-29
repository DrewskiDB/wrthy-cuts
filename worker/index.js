// Cloudflare runs this only when no static file matches the request
// (html_handling is "none", so "/" has no file of its own).
// It serves index.html for "/" and passes everything else through,
// which gives the normal 404 for missing paths.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      url.pathname = "/index.html";
      return env.ASSETS.fetch(new Request(url, request));
    }
    return env.ASSETS.fetch(request);
  },
};
