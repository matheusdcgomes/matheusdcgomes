// Draws the contribution calendar shown in the README.
// data/github.json: refreshed here from the public GitHub calendar.
// data/gitlab.json: daily commit counts only, updated by hand from a local script.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const USER = "MatheusGomeesDev";
const SEEDED_UNTIL = "2026-12-24";
const path = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const read = (p) => JSON.parse(readFileSync(path(p), "utf8"));
const day = (d) => d.toISOString().slice(0, 10);
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);

const github = read("data/github.json");
const gitlab = read("data/gitlab.json");

try {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { contributions } = await res.json();
  // Days up to SEEDED_UNTIL came from the signed-in calendar, which also counts private repositories.
  for (const { date, count } of contributions)
    if (date > SEEDED_UNTIL && count > (github[date] ?? 0)) github[date] = count;
  const sorted = Object.fromEntries(Object.entries(github).sort());
  writeFileSync(path("data/github.json"), JSON.stringify(sorted, null, 1) + "\n");
} catch (error) {
  console.warn(`GitHub calendar unavailable (${error.message}), using saved data`);
}

const today = new Date(`${day(new Date())}T00:00:00Z`);
const first = addDays(today, -547);
const start = addDays(first, -first.getUTCDay());
const sum = (data) =>
  Object.entries(data).reduce((t, [d, n]) => (d >= day(first) && d <= day(today) ? t + n : t), 0);
const totals = { github: sum(github), gitlab: sum(gitlab) };

const CELL = 8, STEP = 10, LEFT = 30, TOP = 62;
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const level = (n) => (n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 7 ? 3 : 4);
const themes = {
  light: { ink: "#1f2328", muted: "#59636e", ramp: ["#efefef", "#9dc8f7", "#519ced", "#2370cd", "#0e3d7e"] },
  dark: { ink: "#f0f6fc", muted: "#9198a1", ramp: ["#262b33", "#0f4a96", "#1b64be", "#519ced", "#b6d5f8"] },
};

for (const [name, theme] of Object.entries(themes)) {
  const out = [];
  const text = (x, y, value, { size = 11, fill = theme.muted, weight = 400, anchor = "start" } = {}) =>
    out.push(`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" text-anchor="${anchor}">${value}</text>`);

  let column = 0, lastLabel = -4;
  for (let date = start; date <= today; date = addDays(date, 1)) {
    const row = date.getUTCDay();
    column = Math.round((date - start) / 86400000 - row) / 7;
    const x = LEFT + column * STEP;
    if (date.getUTCDate() <= 7 && row === 0 && column - lastLabel >= 3) {
      text(x, TOP - 8, months[date.getUTCMonth()]);
      lastLabel = column;
    }
    if (date < first) continue;
    const key = day(date);
    const count = (github[key] ?? 0) + (gitlab[key] ?? 0);
    out.push(`<rect x="${x}" y="${TOP + row * STEP}" width="${CELL}" height="${CELL}" rx="2" fill="${theme.ramp[level(count)]}"/>`);
  }
  [["Mon", 1], ["Wed", 3], ["Fri", 5]].forEach(([label, row]) => text(0, TOP + row * STEP + 8, label));

  const width = LEFT + (column + 1) * STEP;
  const bottom = TOP + 7 * STEP + 18;
  const total = totals.github + totals.gitlab;
  text(0, 18, `${total} contributions in the last 18 months`, { size: 16, fill: theme.ink, weight: 600 });
  text(0, bottom, `GitHub ${totals.github} · GitLab (work) ${totals.gitlab} · Updated ${day(today)}`);
  text(width - 5 * STEP - 38, bottom, "Less", { anchor: "end" });
  theme.ramp.forEach((color, i) =>
    out.push(`<rect x="${width - 5 * STEP - 32 + i * STEP}" y="${bottom - 9}" width="${CELL}" height="${CELL}" rx="2" fill="${color}"/>`));
  text(width, bottom, "More", { anchor: "end" });

  const label = `${total} contributions in the last 18 months across GitHub and GitLab`;
  writeFileSync(
    path(`assets/contributions-${name}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${bottom + 8}" width="${width}" height="${bottom + 8}" role="img" aria-label="${label}" font-family="-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif">\n${out.join("\n")}\n</svg>\n`,
  );
}
console.log(totals);
