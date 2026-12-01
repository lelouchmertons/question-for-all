import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const baselinePath = path.join(root, "dist/assets/questions.baseline.mjs");
const baselineSource = execFileSync("git", ["show", "HEAD:dist/assets/questions.js"], { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 });
fs.writeFileSync(baselinePath, baselineSource);

try {
  const suffix = Date.now();
  const baseline = await import(pathToFileURL(baselinePath).href + `?audit=${suffix}`);
  const current = await import(pathToFileURL(path.join(root, "dist/assets/questions.js")).href + `?audit=${suffix}`);
  const baselineBank = baseline.questionBank;
  const bank = current.questionBank;
  const additions = bank.questions.filter(q => /^farmacia-10(?:4[1-9]|[5-7]\d|80)$/.test(q.id) && q.contentVersion === "farmacia-complemento344-20261201-l2");
  const source = await import(pathToFileURL(path.join(root, "dist/assets/farmacia-complemento-344-lote2.js")).href + `?audit=${suffix}`);
  const replacementIds = ["farmacia-241","farmacia-242","farmacia-244","farmacia-245","farmacia-249","farmacia-250","farmacia-253","farmacia-246","farmacia-248","farmacia-255"];
  const addedIds = Array.from({ length: 40 }, (_, i) => `farmacia-${1041 + i}`);
  assert.equal(bank.questions.length, 5330);
  assert.equal(bank.questions.filter(q => q.subjectId === "farmacia").length, 1080);
  assert.equal(additions.length, 40);
  assert.equal(source.complemento344Lote2Autoria.length, 50);
  assert.equal(source.complemento344Lote2Substituidas.length, 10);
  assert(source.complemento344Lote2Autoria.every(row => row[1].length >= 100 && row[3].length === 4 &&
    new Set([row[2], ...row[3]]).size === 5 && row[4].length >= 160 &&
    row[5].length === 4 && new Set(row[5]).size === 4 && row[7]));
  assert.equal(new Set(source.complemento344Lote2Autoria.map(row => row[1].trim().toLocaleLowerCase("pt-BR"))).size, 50);
  assert.deepEqual(additions.map(q => q.number), Array.from({ length: 40 }, (_, i) => 225 + i));
  assert.deepEqual(new Set(additions.map(q => q.id)), new Set(addedIds));
  assert.equal(new Set(bank.questions.map(q => q.id)).size, bank.questions.length);
  const pharmacy = bank.questions.filter(q => q.subjectId === "farmacia").sort((a, b) => a.number - b.number);
  assert.deepEqual(pharmacy.map(q => q.number), Array.from({ length: 1080 }, (_, i) => i + 1));
  const ids = new Set(bank.questions.map(q => q.id));
  for (const id of replacementIds) assert(ids.has(id), `replacement missing: ${id}`);
  const validNewRecords = additions.every(q => {
    const letters = q.options.map(o => o.letter);
    return q.subjectId === "farmacia" && q.topic && q.stem.length >= 100 &&
      letters.join("") === "ABCDE" && new Set(q.options.map(o => o.text)).size === 5 &&
      letters.includes(q.answer) && q.explanation.length >= 160 &&
      /https:\/\//.test(q.reference) && q.referenceDate === "2026-12-01";
  });
  assert(validNewRecords, "new question shape/editorial minimum invalid");
  const replacementChanges = [];
  for (const id of replacementIds) {
    const old = baselineBank.questions.find(q => q.id === id);
    const next = bank.questions.find(q => q.id === id);
    assert(old && next, `missing replacement pair ${id}`);
    const oldComparable = { ...old }; delete oldComparable.number;
    const nextComparable = { ...next }; delete nextComparable.number;
    assert.notDeepEqual(nextComparable, oldComparable, `replacement unchanged: ${id}`);
    replacementChanges.push(id);
  }
  const baselineById = new Map(baselineBank.questions.map(q => [q.id, q]));
  const unplannedChanges = [];
  for (const q of bank.questions) {
    const old = baselineById.get(q.id);
    if (!old || replacementIds.includes(q.id)) continue;
    const a = { ...old }; delete a.number;
    const b = { ...q }; delete b.number;
    if (JSON.stringify(a) !== JSON.stringify(b)) unplannedChanges.push(q.id);
  }
  assert.deepEqual(unplannedChanges, []);
  const duplicateNewStems = additions.filter(q =>
    pharmacy.some(other => other.id !== q.id && other.stem.trim().toLocaleLowerCase("pt-BR") === q.stem.trim().toLocaleLowerCase("pt-BR"))
  ).map(q => q.id);
  assert.deepEqual(duplicateNewStems, []);
  const answerDistribution = Object.fromEntries("ABCDE".split("").map(letter => [letter, additions.filter(q => q.answer === letter).length]));
  const correctOptionLengthRanks = Object.fromEntries([1,2,3,4,5].map(rank => [rank, additions.filter(q => {
    const correct = q.options.find(o => o.letter === q.answer).text.length;
    return q.options.filter(o => o.text.length <= correct).length === rank;
  }).length]));
  const citationOk = additions.every(q => q.reference.includes("https://"));
  const result = {
    status: "passed",
    baselineCommit: execFileSync("git", ["rev-parse", "--short", "HEAD"], { encoding: "utf8" }).trim(),
    totalQuestions: bank.questions.length,
    pharmacyQuestions: pharmacy.length,
    newQuestions: additions.length,
    replacementIds: replacementChanges,
    displayRange: [225, 264],
    answerDistribution,
    correctOptionLengthRanks,
    allRecordsValid: validNewRecords,
    citationsPresent: citationOk,
    duplicateNewStems,
    unplannedContentChanges: unplannedChanges,
    topicCounts: Object.fromEntries([...new Set(additions.map(q => q.area))].map(area => [area, additions.filter(q => q.area === area).length])),
    checks: ["50 itens de autoria completos; cada item tem 5 alternativas e 4 razões específicas de descarte", "40 novos IDs em sequência e sem colisões", "10 substituições ocorreram nos IDs aprovados", "numeração farmacêutica contínua de 1 a 1080", "nenhuma alteração não planejada por comparação com HEAD", "alternativas A–E únicas e gabarito válido", "explicação e fonte oficial presentes", "nenhum enunciado novo duplicado na matéria"]
  };
  console.log(JSON.stringify(result, null, 2));
} finally {
  fs.rmSync(baselinePath, { force: true });
}
