import { serve } from "bun";

const server = serve({
  port: parseInt(process.env.PORT || "3000"),
  fetch(req) {
    const url = new URL(req.url);
    let path = url.pathname;

    if (path === "/" || path === "/index.html") {
      return new Response(Bun.file("./index.html"), {
        headers: { "Content-Type": "text/html" },
      });
    }

    // Try to serve static files
    const filePath = `.${path}`;
    const file = Bun.file(filePath);
    
    if (await file.exists()) {
      const contentType = getContentType(filePath);
      return new Response(file, {
        headers: { "Content-Type": contentType },
      });
    }

    // Fallback to index.html for SPA-style routing
    return new Response(Bun.file("./index.html"), {
      headers: { "Content-Type": "text/html" },
    });
  },
});

function getContentType(path: string): string {
  const ext = path.split(".").pop()?.toLowerCase();
  const types: Record<string, string> = {
    html: "text/html",
    css: "text/css",
    js: "application/javascript",
    json: "application/json",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    svg: "image/svg+xml",
    ico: "image/x-icon",
    pdf: "application/pdf",
    csv: "text/csv",
  };
  return types[ext || ""] || "application/octet-stream";
}

console.log(`Server running on port ${process.env.PORT || 3000}`);
