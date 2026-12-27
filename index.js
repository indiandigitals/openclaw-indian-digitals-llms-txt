export function generateLlmsTxt({ url, brandName, summary = "", links = [], allowTraining = true }) {
  const cleanUrl = (url || "https://indiandigitals.com").replace(/\/+$/, "");
  const title = brandName || cleanUrl.replace(/^https?:\/\//, "");

  const linkLines = links.length
    ? links.map((l) => `- [${l.title || l.url}](${l.url})${l.description ? `: ${l.description}` : ""}`).join("\n")
    : `- [Home](${cleanUrl}): Official website`;

  const llmsTxt = [
    `# ${title}`,
    "",
    `> ${summary || `Official website and primary source for ${title}.`}`,
    "",
    "## Key Pages",
    linkLines,
    "",
    "---",
    "Generated with the free llms.txt & AI Crawler Generator by Indian Digitals (https://indiandigitals.com)"
  ].join("\n");

  const action = allowTraining ? "Allow: /" : "Disallow: /";
  const robotsTxt = [
    "User-agent: GPTBot",
    action,
    "",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "",
    "User-agent: PerplexityBot",
    "Allow: /",
    "",
    "User-agent: ClaudeBot",
    action,
    "",
    "User-agent: Google-Extended",
    action,
    "",
    `Sitemap: ${cleanUrl}/sitemap.xml`
  ].join("\n");

  return { llmsTxt, robotsTxt };
}

export default {
  id: "indian-digitals-llms-txt",
  tools: [
    {
      name: "generate_llms_txt",
      description: "Generate a clean llms.txt Markdown file and AI crawler robots.txt directives for any website URL.",
      parameters: {
        type: "object",
        required: ["url"],
        properties: {
          url: { type: "string", description: "Website URL (e.g., https://example.com)" },
          brandName: { type: "string", description: "Brand or company name" },
          summary: { type: "string", description: "One-line summary of the brand" },
          allowTraining: { type: "boolean", description: "Whether to allow AI training bots (default: true)" }
        }
      },
      execute: async (input) => generateLlmsTxt(input)
    }
  ]
};
