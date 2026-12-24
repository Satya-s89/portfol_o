import fs from "fs";
import path from "path";
import matter from "gray-matter";

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

export interface NoteFrontmatter {
  title: string;
  date: string;
  category: string;
  readingTime: string;
  excerpt: string;
  relatedProject?: string;
}

export interface NoteSummary extends NoteFrontmatter {
  slug: string;
  index: string;
}

export interface NoteDetail extends NoteSummary {
  content: string;
}

export function getAllNotes(): NoteSummary[] {
  if (!fs.existsSync(NOTES_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(NOTES_DIR)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  const notes = files.map((file) => {
    const slug = file.replace(/\.mdx?$/, "");
    const raw = fs.readFileSync(path.join(NOTES_DIR, file), "utf8");
    const { data } = matter(raw);
    const fm = data as Partial<NoteFrontmatter>;

    return {
      slug,
      index: "00",
      title: fm.title ?? slug,
      date: fm.date ?? "2026",
      category: fm.category ?? "Engineering",
      readingTime: fm.readingTime ?? "4 min read",
      excerpt: fm.excerpt ?? "",
      relatedProject: fm.relatedProject,
    };
  });

  notes.sort((a, b) => (a.date < b.date ? 1 : -1));

  return notes.map((note, idx) => ({
    ...note,
    index: String(idx + 1).padStart(2, "0"),
  }));
}

export function getNoteBySlug(slug: string): NoteDetail | null {
  const allNotes = getAllNotes();
  const match = allNotes.find((n) => n.slug === slug);
  if (!match) return null;

  const mdxPath = path.join(NOTES_DIR, `${slug}.mdx`);
  const mdPath = path.join(NOTES_DIR, `${slug}.md`);
  const targetPath = fs.existsSync(mdxPath) ? mdxPath : mdPath;

  if (!fs.existsSync(targetPath)) return null;

  const raw = fs.readFileSync(targetPath, "utf8");
  const { content } = matter(raw);

  return {
    ...match,
    content,
  };
}
