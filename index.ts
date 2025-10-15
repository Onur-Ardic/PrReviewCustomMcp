import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";

// MCP Sunucusunu oluştur
const server = new Server(
  {
    name: "github-pr-reviewer",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
async function fetchGitHubAPI(url: string) {
  const headers: Record<string, string> = {
    "Accept": "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "MCP-GitHub-PR-Reviewer",
  };
  
  if (GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${GITHUB_TOKEN}`;
  }

  const response = await fetch(url, { headers });
  
  if (!response.ok) {
    throw new Error(`GitHub API hatası: ${response.status} ${response.statusText}`);
  }
  
  return response.json();
}

function parsePRUrl(url: string): { owner: string; repo: string; prNumber: number } | null {
  const match = url.match(/github\.com\/([^\/]+)\/([^\/]+)\/pull\/(\d+)/);
  if (!match) return null;
  
  return {
    owner: match[1],
    repo: match[2],
    prNumber: parseInt(match[3], 10),
  };
}

const TOOLS: Tool[] = [
  {
    name: "github_pr_review",
    description: "GitHub Pull Request linkini alıp detaylı bir code review raporu oluşturur. PR'ın detaylarını, değişiklikleri ve dosyaları analiz eder.",
    inputSchema: {
      type: "object",
      properties: {
        pr_url: {
          type: "string",
          description: "GitHub Pull Request URL'i (örn: https://github.com/owner/repo/pull/123)",
        },
      },
      required: ["pr_url"],
    },
  },
  {
    name: "github_pr_diff",
    description: "GitHub Pull Request'in diff içeriğini getirir (değişikliklerin detayları)",
    inputSchema: {
      type: "object",
      properties: {
        pr_url: {
          type: "string",
          description: "GitHub Pull Request URL'i",
        },
      },
      required: ["pr_url"],
    },
  },
  {
    name: "github_pr_files",
    description: "GitHub Pull Request'te değiştirilen dosyaların listesini getirir",
    inputSchema: {
      type: "object",
      properties: {
        pr_url: {
          type: "string",
          description: "GitHub Pull Request URL'i",
        },
      },
      required: ["pr_url"],
    },
  },
];


server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: TOOLS,
  };
});


interface GitHubPRData {
  title: string;
  state: string;
  user: { login: string };
  created_at: string;
  head: { ref: string };
  base: { ref: string };
  additions: number;
  deletions: number;
  changed_files: number;
  comments: number;
  review_comments: number;
  commits: number;
  body: string | null;
}

interface GitHubComment {
  user: { login: string };
  body: string;
}

interface GitHubReview {
  user: { login: string };
  state: string;
  body: string | null;
}

interface GitHubFile {
  filename: string;
  status: string;
  additions: number;
  deletions: number;
  changes: number;
}


server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  if (!args) {
    return {
      content: [
        {
          type: "text",
          text: "❌ Araç parametreleri eksik",
        },
      ],
      isError: true,
    };
  }

  try {
    switch (name) {
      case "github_pr_review": {
        const prUrl = args.pr_url as string;
        const parsed = parsePRUrl(prUrl);
        
        if (!parsed) {
          return {
            content: [
              {
                type: "text",
                text: "❌ Geçersiz GitHub PR URL'i. Format: https://github.com/owner/repo/pull/123",
              },
            ],
          };
        }

        const { owner, repo, prNumber } = parsed;
        
     
        const prData = await fetchGitHubAPI(
          `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}`
        ) as GitHubPRData;

      
        const comments = await fetchGitHubAPI(
          `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}/comments`
        ) as GitHubComment[];

     
        const reviews = await fetchGitHubAPI(
          `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}/reviews`
        ) as GitHubReview[];

        const report = `
# 📋 Pull Request Review Raporu

## Genel Bilgiler
- **Başlık**: ${prData.title}
- **Durum**: ${prData.state === 'open' ? '🟢 Açık' : '🔴 Kapalı'}
- **Yazar**: @${prData.user.login}
- **Oluşturulma**: ${new Date(prData.created_at).toLocaleDateString('tr-TR')}
- **Branch**: ${prData.head.ref} → ${prData.base.ref}

## İstatistikler
- ➕ Eklenen satır: ${prData.additions}
- ➖ Silinen satır: ${prData.deletions}
- 📁 Değiştirilen dosya: ${prData.changed_files}
- 💬 Yorum sayısı: ${prData.comments}
- 📝 Review sayısı: ${prData.review_comments}
- ✅ Commit sayısı: ${prData.commits}

## Açıklama
${prData.body || '_Açıklama yok_'}

## Mevcut Review'lar
${reviews.length > 0 ? reviews.map((r) => 
  `- **@${r.user.login}** (${r.state}): ${r.body || '_Yorum yok_'}`
).join('\n') : '_Henüz review yok_'}

## Son Yorumlar
${comments.slice(0, 5).map((c) => 
  `- **@${c.user.login}**: ${c.body.substring(0, 100)}...`
).join('\n') || '_Yorum yok_'}

---
🔗 **PR Linki**: ${prUrl}
`;

        return {
          content: [
            {
              type: "text",
              text: report,
            },
          ],
        };
      }

      case "github_pr_diff": {
        const prUrl = args.pr_url as string;
        const parsed = parsePRUrl(prUrl);
        
        if (!parsed) {
          return {
            content: [
              {
                type: "text",
                text: "❌ Geçersiz GitHub PR URL'i",
              },
            ],
          };
        }

        const { owner, repo, prNumber } = parsed;
        

        const diffUrl = `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}`;
        const headers: Record<string, string> = {
          "Accept": "application/vnd.github.v3.diff",
          "User-Agent": "MCP-GitHub-PR-Reviewer",
        };
        
        if (GITHUB_TOKEN) {
          headers["Authorization"] = `Bearer ${GITHUB_TOKEN}`;
        }

        const response = await fetch(diffUrl, { headers });
        const diffContent = await response.text();

        return {
          content: [
            {
              type: "text",
              text: `# 📝 Pull Request Diff\n\n\`\`\`diff\n${diffContent.substring(0, 8000)}\n\`\`\`\n\n${diffContent.length > 8000 ? '...(kesintiye uğradı, çok uzun)' : ''}`,
            },
          ],
        };
      }

      case "github_pr_files": {
        const prUrl = args.pr_url as string;
        const parsed = parsePRUrl(prUrl);
        
        if (!parsed) {
          return {
            content: [
              {
                type: "text",
                text: "❌ Geçersiz GitHub PR URL'i",
              },
            ],
          };
        }

        const { owner, repo, prNumber } = parsed;
        
        const files = await fetchGitHubAPI(
          `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}/files`
        ) as GitHubFile[];

        const filesList = files.map((f) => 
          `- **${f.filename}** (${f.status})\n  - ➕ ${f.additions} / ➖ ${f.deletions} satır\n  - Değişiklik: ${f.changes} satır`
        ).join('\n\n');

        return {
          content: [
            {
              type: "text",
              text: `# 📁 Pull Request Dosyaları\n\n**Toplam ${files.length} dosya değişti:**\n\n${filesList}`,
            },
          ],
        };
      }

      default:
        throw new Error(`Bilinmeyen araç: ${name}`);
    }
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `❌ Hata oluştu: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
});


async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("🚀 GitHub PR Reviewer MCP Sunucusu başlatıldı");
  
  if (!GITHUB_TOKEN) {
    console.error("⚠️  GITHUB_TOKEN çevre değişkeni ayarlanmamış. Rate limit düşük olabilir.");
  }
}

main().catch((error) => {
  console.error("❌ Sunucu hatası:", error);
  process.exit(1);
});