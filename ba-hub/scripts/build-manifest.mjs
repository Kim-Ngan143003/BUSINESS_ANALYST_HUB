#!/usr/bin/env node
// Quét thư mục content/lessons, đọc phần front matter của từng file .md
// và ghi ra content/manifest.json để web tự hiển thị bài mới.
//   node scripts/build-manifest.mjs           -> tạo manifest một lần
//   node scripts/build-manifest.mjs --watch   -> tự tạo lại mỗi khi thêm/sửa bài
import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import { watch } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LESSON_DIR = path.join(ROOT, "content", "lessons");
const INTERVIEW_DIR = path.join(ROOT, "content", "interview");
const OUT = path.join(ROOT, "content", "manifest.json");

const REQUIRED = ["id", "title", "type", "stage", "order", "summary", "sources"];
const TYPES = ["ly-thuyet", "thuc-hanh"];

function unquote(v) {
  v = v.trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) return v.slice(1, -1);
  return v;
}
function splitInline(list) {
  const out = []; let cur = ""; let q = null;
  for (const ch of list) {
    if (q) { cur += ch; if (ch === q) q = null; continue; }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if (ch === ",") { out.push(cur); cur = ""; continue; }
    cur += ch;
  }
  if (cur.trim()) out.push(cur);
  return out.map(unquote).filter(Boolean);
}
function scalar(v) {
  v = v.trim();
  if (v.startsWith("[") && v.endsWith("]")) return splitInline(v.slice(1, -1));
  if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
  return unquote(v);
}
export function parseFrontMatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: text };
  const data = {}; let lastKey = null;
  for (const raw of m[1].split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    const item = raw.match(/^\s+-\s+(.*)$/);
    if (item && lastKey) {
      if (!Array.isArray(data[lastKey])) data[lastKey] = [];
      data[lastKey].push(unquote(item[1]));
      continue;
    }
    const kv = raw.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (kv) { lastKey = kv[1]; data[lastKey] = kv[2] === "" ? [] : scalar(kv[2]); }
  }
  return { data, body: text.slice(m[0].length) };
}

async function walk(dir) {
  const out = [];
  try { await stat(dir); } catch { return out; }
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith(".md") && !e.name.startsWith("_")) out.push(p);
  }
  return out;
}

export async function build() {
  const files = await walk(LESSON_DIR);
  const lessons = []; const problems = []; const ids = new Set();
  for (const f of files) {
    const rel = path.relative(ROOT, f).split(path.sep).join("/");
    const { data, body } = parseFrontMatter(await readFile(f, "utf8"));
    const missing = REQUIRED.filter((k) => data[k] === undefined || data[k] === "");
    if (missing.length) { problems.push(`${rel}: thiếu ${missing.join(", ")}`); continue; }
    if (!TYPES.includes(data.type)) { problems.push(`${rel}: type phải là ${TYPES.join(" hoặc ")}`); continue; }
    if (ids.has(data.id)) { problems.push(`${rel}: id "${data.id}" bị trùng`); continue; }
    ids.add(data.id);
    const words = body.replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
    const { mtime } = await stat(f);
    lessons.push({
      id: String(data.id), title: data.title, type: data.type,
      stage: Number(data.stage), order: Number(data.order),
      topic: data.topic || "Khác", level: data.level || "Cơ bản",
      duration: data.duration || `${Math.max(5, Math.round(words / 180))} phút`,
      tools: [].concat(data.tools || []), sources: [].concat(data.sources || []),
      tags: [].concat(data.tags || []), summary: data.summary,
      file: rel, updated: mtime.toISOString().slice(0, 10), words,
    });
  }
  lessons.sort((a, b) => a.stage - b.stage || a.type.localeCompare(b.type) || a.order - b.order);

  // Bộ câu hỏi phỏng vấn: content/interview/*.md, mỗi câu hỏi bắt đầu bằng "### "
  const interviews = [];
  for (const f of await walk(INTERVIEW_DIR)) {
    const rel = path.relative(ROOT, f).split(path.sep).join("/");
    const { data, body } = parseFrontMatter(await readFile(f, "utf8"));
    const missing = ["id", "title", "topic", "summary", "sources"].filter((k) => data[k] === undefined || data[k] === "");
    if (missing.length) { problems.push(`${rel}: thiếu ${missing.join(", ")}`); continue; }
    if (ids.has(data.id)) { problems.push(`${rel}: id "${data.id}" bị trùng`); continue; }
    ids.add(data.id);
    const heads = body.match(/^### .*$/gm) || [];
    const kinds = {};
    heads.forEach((h) => { const m = h.match(/^### \[([^\]]+)\]/); const k = m ? m[1] : "Khác"; kinds[k] = (kinds[k] || 0) + 1; });
    const { mtime } = await stat(f);
    interviews.push({
      id: String(data.id), title: data.title, topic: data.topic, level: data.level || "Cơ bản",
      order: Number(data.order) || 99, summary: data.summary, sources: [].concat(data.sources || []),
      related: [].concat(data.related || []), count: heads.length, kinds, file: rel,
      updated: mtime.toISOString().slice(0, 10),
    });
  }
  interviews.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));

  const manifest = { generatedAt: new Date().toISOString(), count: lessons.length, lessons, interviews };
  await writeFile(OUT, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`✔ manifest.json: ${lessons.length} bài, ${interviews.length} bộ câu hỏi phỏng vấn`);
  for (const p of problems) console.warn(`  ⚠ bỏ qua ${p}`);
  return { manifest, problems };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const { problems } = await build();
  if (process.argv.includes("--watch")) {
    console.log("Đang theo dõi content/lessons và content/interview ... (Ctrl+C để dừng)");
    let t = null;
    const again = (_, name) => { if (name && !String(name).endsWith(".md")) return; clearTimeout(t); t = setTimeout(() => build().catch(console.error), 300); };
    watch(LESSON_DIR, { recursive: true }, again);
    try { watch(INTERVIEW_DIR, { recursive: true }, again); } catch { /* chưa có thư mục phỏng vấn */ }
  } else if (problems.length && process.argv.includes("--strict")) {
    process.exit(1);
  }
}
