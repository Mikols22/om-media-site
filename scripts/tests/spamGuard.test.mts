import { checkSubmission, HONEYPOT_FIELD, RENDERED_AT_FIELD, withoutGuardFields } from "../../src/lib/spamGuard";
const req = (ip: string) => new Request("https://x/", { headers: { "x-forwarded-for": ip } });
const ok = (n: string, c: boolean) => console.log(`  ${c ? "PASS" : "FAIL"}  ${n}`);
let pass = true; const t = (n: string, c: boolean) => { if (!c) pass = false; ok(n, c); };

// the bot that just applied: fills everything, posts instantly
const bot = { name: "ATzYvQdjXztJYPrObdWahj", [HONEYPOT_FIELD]: "https://qhsxebnqbtz.com", [RENDERED_AT_FIELD]: Date.now() };
t("honeypot filled -> spam", checkSubmission(bot, req("1.1.1.1")).spam === true);

t("submitted in 200ms -> spam",
  checkSubmission({ [RENDERED_AT_FIELD]: Date.now() - 200 }, req("2.2.2.2")).spam === true);

t("real person, 45s -> allowed",
  checkSubmission({ name: "Oscar", [HONEYPOT_FIELD]: "", [RENDERED_AT_FIELD]: Date.now() - 45_000 }, req("3.3.3.3")).spam === false);

t("unusual name, slow, empty honeypot -> allowed (no content heuristics)",
  checkSubmission({ name: "Xx Ngcobo-Oyelaran", email: "k.i.n.a.y.a@gmail.com", [RENDERED_AT_FIELD]: Date.now() - 60_000 }, req("4.4.4.4")).spam === false);

t("no timestamp at all -> allowed (JS disabled / old cache)",
  checkSubmission({ name: "Oscar" }, req("5.5.5.5")).spam === false);

t("clock skew (future timestamp) -> allowed",
  checkSubmission({ [RENDERED_AT_FIELD]: Date.now() + 120_000 }, req("6.6.6.6")).spam === false);

t("form left open 2 days -> spam (stale)",
  checkSubmission({ [RENDERED_AT_FIELD]: Date.now() - 48*3600*1000 }, req("7.7.7.7")).spam === true);

const slow = () => ({ [RENDERED_AT_FIELD]: Date.now() - 30_000 });
const r = Array.from({ length: 7 }, () => checkSubmission(slow(), req("8.8.8.8")).spam);
t("rate limit: first 5 allowed, 6th+ blocked", r.slice(0,5).every(x => !x) && r[5] === true && r[6] === true);

t("a second IP is unaffected", checkSubmission(slow(), req("9.9.9.9")).spam === false);

const cleaned = withoutGuardFields({ name: "Oscar", [HONEYPOT_FIELD]: "", [RENDERED_AT_FIELD]: 1 } as Record<string, unknown>);
t("guard fields stripped before the CRM sees it",
  !(HONEYPOT_FIELD in cleaned) && !(RENDERED_AT_FIELD in cleaned) && cleaned.name === "Oscar");

console.log(pass ? "\n  ALL PASS" : "\n  FAILURES ABOVE");
process.exit(pass ? 0 : 1);
