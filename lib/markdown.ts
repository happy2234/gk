// Minimal renderer for the project write-ups stored in content/*.json:
// "## Heading" blocks and plain paragraphs separated by blank lines.
function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function renderBody(body: string): string {
  return body
    .split("\n\n")
    .map((block) => {
      if (block.startsWith("## ")) return `<h2>${esc(block.slice(3))}</h2>`;
      if (block.startsWith("### ")) return `<h2>${esc(block.slice(4))}</h2>`;
      return `<p>${esc(block)}</p>`;
    })
    .join("");
}
