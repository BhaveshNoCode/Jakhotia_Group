function assetPath(pathname) {
  if (pathname === "/") return "/index.html";
  if (pathname.endsWith("/")) return `${pathname}index.html`;
  if (!pathname.split("/").pop()?.includes(".")) return `${pathname}.html`;
  return pathname;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = assetPath(decodeURIComponent(url.pathname));
    const assetUrl = new URL(path, request.url);
    let response = await env.ASSETS.fetch(new Request(assetUrl, request));

    if (response.status === 404 && path.endsWith(".html")) {
      const notFoundUrl = new URL("/404.html", request.url);
      const notFound = await env.ASSETS.fetch(new Request(notFoundUrl, request));
      response = new Response(notFound.body, {
        status: 404,
        headers: notFound.headers,
      });
    }

    return response;
  },
};
