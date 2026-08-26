import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const skillsRoot = join(repoRoot, "skills");
const expectedSkills = [
  "declaratify",
  "declaratify-effector",
  "declaratify-form",
  "declaratify-navigation",
  "declaratify-playwright-behavioral-specs",
  "declaratify-react",
  "declaratify-schema",
  "declaratify-tanstack",
  "declaratify-ts",
  "setup-declaratify-skills",
];

function read(path) {
  return readFileSync(join(repoRoot, path), "utf8");
}

function frontmatter(body) {
  const match = body.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  assert.ok(match, "SKILL.md must begin with YAML frontmatter");

  const fields = {};
  let currentKey;
  for (const line of match[1].split(/\r?\n/)) {
    const entry = line.match(/^([a-zA-Z][\w-]*):\s*(.*)$/);
    if (entry) {
      currentKey = entry[1];
      fields[currentKey] = entry[2].replace(/^>\s*$/, "").trim();
    } else if (currentKey && /^\s+/.test(line)) {
      fields[currentKey] = `${fields[currentKey]} ${line.trim()}`.trim();
    }
  }
  return fields;
}

function walk(directory, extension) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return walk(path, extension);
    return entry.name.endsWith(extension) ? [path] : [];
  });
}

test("publishes the complete declared skill family", () => {
  const actual = readdirSync(skillsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(skillsRoot, entry.name, "SKILL.md")))
    .map((entry) => entry.name)
    .sort();

  assert.deepEqual(actual, expectedSkills);

  for (const name of actual) {
    const fields = frontmatter(read(`skills/${name}/SKILL.md`));
    assert.equal(fields.name, name);
    assert.ok(fields.description, `${name} must have a description`);
  }
});

test("keeps every local Markdown link resolvable", () => {
  let checked = 0;

  for (const file of walk(repoRoot, ".md")) {
    const body = readFileSync(file, "utf8");
    for (const match of body.matchAll(/\[[^\]]*]\(([^)]+)\)/g)) {
      let target = match[1].trim();
      if (target.startsWith("<") && target.endsWith(">")) {
        target = target.slice(1, -1);
      }
      if (/^(?:https?:|mailto:|#)/.test(target)) continue;

      target = decodeURIComponent(target.split("#")[0]);
      if (!target) continue;

      checked += 1;
      assert.ok(existsSync(resolve(dirname(file), target)), `${file}: ${match[1]}`);
    }
  }

  assert.ok(checked > 100, "expected the family to contain cross-skill links");
});

test("keeps plugin metadata aligned", () => {
  const manifests = [
    ".codex-plugin/plugin.json",
    ".claude-plugin/plugin.json",
    ".cursor-plugin/plugin.json",
  ].map((path) => JSON.parse(read(path)));

  for (const manifest of manifests) {
    assert.equal(manifest.name, "declaratify");
    assert.equal(manifest.version, "0.1.0");
    assert.equal(manifest.license, "MIT");
    assert.equal(manifest.skills, "./skills/");
  }

  const codexMarketplace = JSON.parse(read(".agents/plugins/marketplace.json"));
  const claudeMarketplace = JSON.parse(read(".claude-plugin/marketplace.json"));
  assert.equal(codexMarketplace.plugins[0].name, "declaratify");
  assert.equal(claudeMarketplace.plugins[0].name, "declaratify");
});

test("documents the full family in both readmes", () => {
  for (const path of ["README.md", "README.ru.md"]) {
    const body = read(path);
    for (const name of expectedSkills) {
      assert.ok(body.includes(`skills/${name}/`), `${path} must include ${name}`);
    }
  }
});

test("requires a discovery-first, non-destructive setup workflow", () => {
  const setup = read("skills/setup-declaratify-skills/SKILL.md");
  const migration = read("skills/setup-declaratify-skills/references/migration.md");
  const verification = read("skills/setup-declaratify-skills/references/verification.md");

  for (const phrase of [
    "Explore, present, confirm, install, and verify.",
    "Ask for confirmation before the first write",
    "Do not overwrite an existing directory",
    "Do not use `ln -sfn` against an existing directory",
  ]) {
    assert.ok(setup.includes(phrase));
  }

  assert.ok(migration.includes("Classify every existing target before changing it."));
  assert.match(verification, /Filesystem presence\s+alone is insufficient/);
});
