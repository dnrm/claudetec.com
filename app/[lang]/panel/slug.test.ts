import assert from "node:assert/strict";
import { test } from "node:test";
import { slugify } from "./slug.ts";

test("slugify", () => {
  assert.equal(slugify("¡Ganadores del Hackathon Claude!"), "ganadores-del-hackathon-claude");
  assert.equal(slugify("  Año 2026 — Educación  "), "ano-2026-educacion");
  assert.equal(slugify("???"), "");
});
