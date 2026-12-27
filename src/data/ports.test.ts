import assert from "node:assert/strict";
import { test } from "node:test";
import { ports, seas } from "./ports.ts";
import { matches } from "./search.ts";

test("番号は小さい順で、重ならない", () => {
  const n = ports.map((p) => p.number);
  assert.deepEqual(n, [...new Set(n)].sort((a, b) => a - b));
});

test("一覧の海域に、どの番号も 1 回ずつ入っている", () => {
  assert.deepEqual(seas.flatMap(([, n]) => n).sort((a, b) => a - b), ports.map((p) => p.number));
});

test("絞り込み：番号は頭から、言葉は全角・大文字の違いを気にしない", () => {
  const find = (q: string) => ports.filter((p) => matches(`${p.label ?? p.number} ${p.name} ${p.what} ${p.aliases}`, q)).map((p) => p.number);
  assert.deepEqual(find("８０８０"), [8080]);
  assert.deepEqual(find("ssh"), [22]);
  assert.deepEqual(find("リモートデスクトップ"), [3389]);
  assert.deepEqual(find("68"), [67]);
  assert.ok(find("80").includes(80) && !find("80").includes(5900));
  assert.deepEqual(find("メール").length, 6);
  assert.deepEqual(find("ない番号"), []);
});
