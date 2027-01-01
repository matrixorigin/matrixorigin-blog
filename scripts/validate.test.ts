import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";

function checkArticles(t: TestContext, articles: Record<string, string[]>, error?: RegExp) {
  const dir = mkdtempSync(join(tmpdir(), "blog-validate-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const [slug, fields] of Object.entries(articles)) {
    mkdirSync(join(dir, slug));
    const lines = [
      "---",
      "title: PDF guide",
      'date: "2026-12-25"',
      "description: A guide to parsing PDFs",
      ...fields,
      "---",
      "Article body",
    ];
    writeFileSync(join(dir, slug, "index.md"), lines.join("\n"));
  }

  const result = spawnSync(
    process.execPath,
    ["--import", "tsx", join(import.meta.dirname, "validate.ts"), dir],
    { encoding: "utf8" },
  );
  assert.ifError(result.error);
  assert.equal(result.status, error ? 1 : 0, result.stdout + result.stderr);
  if (error) assert.match(result.stdout, error);
}

const hub = "tags: [knowledge-hub]";
const published = [hub, "status: published"];
const guide = [...published, "lang: en", "topic: docs", "translations: { zh: manual }"];

test("已发布的知识中心文章必须选择分类", (t) => {
  checkArticles(t, { guide: published }, /topic:/);
});

test("知识中心文章不能使用未定义的分类", (t) => {
  checkArticles(t, { guide: [...published, "topic: unknown"] }, /topic:/);
});

test("普通博客不能设置 topic，即使第二个标签是 knowledge-hub", (t) => {
  checkArticles(t, { blog: ["tags: [news, knowledge-hub]", "topic: docs"] }, /topic:/);
});

test("允许普通博客、未分类的草稿和先发布的单语文章", (t) => {
  checkArticles(t, { blog: ["tags: [news]"], draft: [hub, "status: draft"], guide });
});

test("未发布的译文可以暂时使用不同的分类", (t) => {
  checkArticles(t, { guide, manual: [hub, "lang: zh", "status: draft", "topic: data"] });
});

test("已发布的关联译文分类相同时通过", (t) => {
  checkArticles(t, { guide, manual: [...published, "lang: zh", "topic: docs"] });
});

test("已发布的关联译文分类不同时指出译文目录", (t) => {
  checkArticles(t, { guide, manual: [...published, "lang: zh", "topic: data"] }, /topic: .*manual/);
});
