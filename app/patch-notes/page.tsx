import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

async function getReleases() {
  try {
    const res = await fetch(
      "https://api.github.com/repos/Parcoil/Sparkle/releases?per_page=20",
      { redirect: "follow", next: { revalidate: 3600 } },
    );
    if (!res.ok) return null;
    const releases = await res.json();
    return releases.map((release: any) => ({
      version: release.tag_name ? release.tag_name.replace("v", "") : "Unknown",
      date: release.published_at
        ? new Date(release.published_at).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        : "Unknown",
      body: release.body || "",
    }));
  } catch {
    return null;
  }
}

function renderInlineMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(
      /`([^`]+)`/g,
      '<code class="bg-accent px-1 py-0.5 rounded text-sm">$1</code>',
    )
    .replace(
      /<img([^>]*?)>/gi,
      '<img$1 class="my-4 block max-w-full rounded-lg" />',
    );
}

function parseMarkdown(text: string): string {
  if (!text) return "";

  // Remove the checksums section that GitHub appends to release notes.
  const markdown = text.replace(/^### Checksums[\s\S]*$/im, "");

  const html: string[] = [];
  const listStack: { indent: number; tag: "ul" | "ol" }[] = [];
  let paragraph: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    html.push(
      `<p class="mb-3">${renderInlineMarkdown(paragraph.join(" "))}</p>`,
    );
    paragraph = [];
  };

  const closeLists = () => {
    while (listStack.length > 0) {
      const list = listStack.pop()!;
      html.push(`</li></${list.tag}>`);
    }
  };

  const closeListsDeeperThan = (indent: number) => {
    while (
      listStack.length > 0 &&
      listStack[listStack.length - 1].indent > indent
    ) {
      const list = listStack.pop()!;
      html.push(`</li></${list.tag}>`);
    }
  };

  const openList = (indent: number, tag: "ul" | "ol") => {
    const listClass =
      tag === "ul"
        ? "my-2 ml-4 list-disc space-y-1"
        : "my-2 ml-4 list-decimal space-y-1";
    html.push(`<${tag} class="${listClass}">`);
    listStack.push({ indent, tag });
  };

  for (const rawLine of markdown.split("\n")) {
    const line = rawLine.replace(/\s+$/, "");

    if (!line.trim()) {
      flushParagraph();
      closeLists();
      continue;
    }

    if (line.startsWith("### ")) {
      flushParagraph();
      closeLists();
      html.push(
        `<h4 class="text-base font-semibold mt-4 mb-2">${renderInlineMarkdown(line.slice(4))}</h4>`,
      );
      continue;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      closeLists();
      html.push(
        `<h3 class="text-lg font-semibold mt-5 mb-2">${renderInlineMarkdown(line.slice(3))}</h3>`,
      );
      continue;
    }

    if (line.startsWith("# ")) {
      flushParagraph();
      closeLists();
      html.push(
        `<h2 class="text-xl font-bold mt-6 mb-3">${renderInlineMarkdown(line.slice(2))}</h2>`,
      );
      continue;
    }

    const listMatch = line.match(/^(\s*)([-*]|\d+\.)\s+(.*)$/);

    if (listMatch) {
      flushParagraph();

      const indent = listMatch[1].replace(/\t/g, "  ").length;
      const tag = /^\d+\.$/.test(listMatch[2]) ? "ol" : "ul";
      const content = listMatch[3];

      closeListsDeeperThan(indent);

      const current = listStack[listStack.length - 1];

      if (!current) {
        openList(indent, tag);
      } else if (indent > current.indent) {
        // The parent item is still open, so the nested list goes inside it.
        openList(indent, tag);
      } else if (current.tag !== tag) {
        html.push(`</li></${current.tag}>`);
        listStack.pop();
        openList(indent, tag);
      } else {
        html.push("</li>");
      }

      html.push(`<li>${renderInlineMarkdown(content)}`);
      continue;
    }

    closeLists();
    paragraph.push(line.trim());
  }

  flushParagraph();
  closeLists();

  return html.join("\n");
}

export const metadata = {
  title: "Patch Notes - Sparkle",
  description:
    "View the latest updates, new features, and bug fixes for Sparkle.",
};

export default async function PatchNotesPage() {
  const releases = await getReleases();

  return (
    <div className="container mx-auto mt-5 min-h-screen px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <h1 className="mb-4 pb-2 text-4xl font-semibold text-foreground sm:text-5xl">
            Patch Notes
          </h1>
          <p className="text-lg text-muted-foreground">
            Stay up to date with the latest features, bug fixes, and
            improvements.
          </p>
        </div>

        {!releases ? (
          <div className="text-center text-muted-foreground">
            <p>Failed to load patch notes. Please try again later.</p>
          </div>
        ) : (
          <div className="space-y-8">
            {releases.map((patch: any) => (
              <Card
                key={patch.version}
                className="overflow-hidden p-0 pb-6 pt-6 gap-2"
              >
                <CardHeader className="flex flex-row items-center justify-between space-y-0 mb-0 border-b">
                  <div className="flex items-center gap-3">
                    <Badge variant="default" className="text-sm">
                      v{patch.version}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {patch.date}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  {patch.body ? (
                    <div
                      className="text-foreground/90"
                      dangerouslySetInnerHTML={{
                        __html: parseMarkdown(patch.body),
                      }}
                    />
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      No release notes available.
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
