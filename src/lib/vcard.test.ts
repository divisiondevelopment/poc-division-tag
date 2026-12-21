// Teste do gerador de vCard (npm run test:vcard): node:test + node:assert, rodando com o strip de tipos do Node.
// Valida as linhas brutas do .vcf (sem parser): N, FN, TEL, escape, CRLF, dobra em 75 octetos e a equipe.
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildVCard, buildVCards, escapeVCard, foldLine, splitName, toE164, vcardFilename } from "./vcard.ts";

const URL_BASE = "https://poc-division-tag.vercel.app";
const bytes = (s: string) => new TextEncoder().encode(s).length;
/** Linhas do .vcf (CRLF), com a dobra desfeita (CRLF + espaço). */
const unfold = (vcf: string) => vcf.replace(/\r\n /g, "").split("\r\n").filter(Boolean);
const line = (vcf: string, prop: string) => unfold(vcf).find((l) => l.startsWith(`${prop}:`) || l.startsWith(`${prop};`));

test("N: sobrenome com partículas e com \"e\"", () => {
  const cases: [string, string][] = [
    ["Bernardo Mesquita", "N:Mesquita;Bernardo;;;"],
    ["Leonardo", "N:;Leonardo;;;"],
    ["Leonardo Lopes", "N:Lopes;Leonardo;;;"],
    ["Thiago Roglio", "N:Roglio;Thiago;;;"],
    ["José Antônio da Silva", "N:da Silva;José Antônio;;;"],
    ["Maria dos Santos", "N:dos Santos;Maria;;;"],
    ["Ana de Souza", "N:de Souza;Ana;;;"],
    ["Pedro do Carmo", "N:do Carmo;Pedro;;;"],
    ["Luiza das Neves", "N:das Neves;Luiza;;;"],
    ["Maria DOS Santos", "N:DOS Santos;Maria;;;"],
    ["João Pedro de la Cruz", "N:Cruz;João Pedro de la;;;"],
    ["Da Silva", "N:Silva;Da;;;"],
    // "e" puxa a palavra anterior (e as partículas antes dela)
    ["Carlos Silva e Souza", "N:Silva e Souza;Carlos;;;"],
    ["Ana Maria Costa e Silva", "N:Costa e Silva;Ana Maria;;;"],
    ["Maria da Costa e Silva", "N:da Costa e Silva;Maria;;;"],
    ["Ana Costa e Silva e Souza", "N:Costa e Silva e Souza;Ana;;;"],
    // nome vazio só quando o nome inteiro é um sobrenome composto com "e"
    ["Silva e Souza", "N:Silva e Souza;;;;"],
  ];
  for (const [name, n] of cases) {
    assert.equal(line(buildVCard({ name, company: "", role: "" }), "N"), n, name);
  }
  assert.deepEqual(splitName("  José   Antônio da Silva "), { given: "José Antônio", family: "da Silva" });
});

test("estrutura: BEGIN/VERSION/END, CRLF, N e FN", () => {
  const vcf = buildVCard({ name: "Bernardo Mesquita", role: "Desenvolvedor Full-stack", company: "Division Development", email: "b@exemplo.com" }, `${URL_BASE}/bernardo`);
  assert.match(vcf, /^BEGIN:VCARD\r\nVERSION:3\.0\r\n/);
  assert.ok(vcf.endsWith("END:VCARD\r\n"));
  assert.doesNotMatch(vcf, /[^\r]\n/, "só CRLF");
  assert.equal(line(vcf, "FN"), "FN:Bernardo Mesquita");
  assert.equal(line(vcf, "ORG"), "ORG:Division Development");
  assert.equal(line(vcf, "TITLE"), "TITLE:Desenvolvedor Full-stack");
  assert.equal(line(vcf, "EMAIL"), "EMAIL;TYPE=INTERNET:b@exemplo.com");
  assert.equal(line(vcf, "URL"), `URL:${URL_BASE}/bernardo`);
  assert.equal(line(vcf, "TEL"), undefined, "sem telefone, sem TEL");
});

test("TEL em E.164", () => {
  assert.equal(line(buildVCard({ name: "Leonardo", company: "", role: "", phone: "555195829213" }), "TEL"), "TEL;TYPE=CELL:+555195829213");
  assert.equal(line(buildVCard({ name: "José", company: "", role: "", phone: "55 (51) 99999-8888" }), "TEL"), "TEL;TYPE=CELL:+5551999998888");
  assert.equal(toE164("()-"), null);
});

test("escape de \\ , ; e quebra de linha", () => {
  assert.equal(escapeVCard("a\\b, c; d\ne"), "a\\\\b\\, c\\; d\\ne");
  const vcf = buildVCard({ name: "José Antônio da Silva", company: "Silva, Souza & Cia\\Ltda", role: "Diretor; Operações" });
  assert.equal(line(vcf, "ORG"), "ORG:Silva\\, Souza & Cia\\\\Ltda");
  assert.equal(line(vcf, "TITLE"), "TITLE:Diretor\\; Operações");
});

test("dobra em 75 octetos, sem partir caracteres acentuados", () => {
  const role = "Diretor de Operações; Logística e Supply Chain, região Sul e Sudeste do Brasil, com atuação em São Paulo";
  const vcf = buildVCard({ name: "José Antônio da Silva", company: "", role });
  for (const l of vcf.split("\r\n")) assert.ok(bytes(l) <= 75, `linha com ${bytes(l)} octetos: ${l}`);
  assert.equal(line(vcf, "TITLE"), `TITLE:${escapeVCard(role)}`, "desdobrada, volta ao valor original");
  const folded = foldLine("Ç".repeat(60)); // 120 octetos
  assert.ok(folded.split("\r\n").every((l) => bytes(l) <= 75));
  assert.equal(folded.replace(/\r\n /g, ""), "Ç".repeat(60));
});

test("equipe Division Development (bernardo, leonardo, thiago): um bloco BEGIN/END por pessoa, com N e FN", () => {
  const team = [
    ["bernardo", "Bernardo Mesquita", "N:Mesquita;Bernardo;;;"],
    ["leonardo", "Leonardo Lopes", "N:Lopes;Leonardo;;;"],
    ["thiago", "Thiago Roglio", "N:Roglio;Thiago;;;"],
  ] as const;
  const people = team.map(([slug, name]) => ({ profile: { name, company: "Division Development", role: "" }, url: `${URL_BASE}/${slug}` }));
  const vcf = buildVCards(people);
  const blocks = vcf.split("END:VCARD\r\n").filter(Boolean).map((b) => `${b}END:VCARD\r\n`);
  assert.equal(blocks.length, 3);
  blocks.forEach((b, i) => {
    assert.match(b, /^BEGIN:VCARD\r\nVERSION:3\.0\r\n/);
    assert.equal(line(b, "N"), team[i][2]);
    assert.equal(line(b, "FN"), `FN:${team[i][1]}`);
    assert.equal(line(b, "URL"), `URL:${URL_BASE}/${team[i][0]}`);
  });
});

test("nome do arquivo: {primeiro-nome}.vcf sem acento", () => {
  assert.equal(vcardFilename("José Antônio da Silva"), "jose.vcf");
  assert.equal(vcardFilename("Bernardo Mesquita"), "bernardo.vcf");
  assert.equal(vcardFilename("   "), "contato.vcf");
});
