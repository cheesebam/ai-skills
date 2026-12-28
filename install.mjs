#!/usr/bin/env node
// skills.json에 정리한 스킬을 한 번에, 또는 분야별로 설치합니다.
//   npx -y github:cheesebam/ai-skills              전부 설치
//   npx -y github:cheesebam/ai-skills design       분야 하나 (여러 개는 띄어서)
//   npx -y github:cheesebam/ai-skills --list       분야와 스킬 목록만 보기
// 스킬은 skills CLI(npx skills add)로, 플러그인은 Claude Code CLI(claude plugin)로 설치합니다. MCP 서버(type: mcp)는 안내만 출력합니다.
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const { categories } = JSON.parse(readFileSync(new URL('./skills.json', import.meta.url), 'utf8'));
const args = process.argv.slice(2);

if (args.includes('--list') || args.includes('-l')) {
  for (const [id, category] of Object.entries(categories)) console.log(`${id.padEnd(12)} ${category.name}: ${category.skills.map(skill => skill.name).join(', ')}`);
  process.exit(0);
}
const unknown = args.filter(arg => arg !== 'all' && !categories[arg]);
if (unknown.length) {
  console.error(`없는 분야입니다: ${unknown.join(', ')}\n사용할 수 있는 분야: ${Object.keys(categories).join(', ')}`);
  process.exit(1);
}
const chosen = !args.length || args.includes('all') ? Object.keys(categories) : args;
const run = command => spawnSync(command, { shell: true, stdio: 'inherit' }).status === 0;
const hasClaude = spawnSync('claude --version', { shell: true, stdio: 'ignore' }).status === 0;
const addedMarketplaces = new Set(), failed = [], skipped = [], manual = [], notes = [];

for (const id of chosen) {
  console.log(`\n== ${categories[id].name} (${id})`);
  for (const skill of categories[id].skills) {
    if (skill.type === 'plugin') {
      if (!hasClaude) { skipped.push(skill.name); continue; }
      if (!addedMarketplaces.has(skill.marketplace)) { run(`claude plugin marketplace add ${skill.marketplace}`); addedMarketplaces.add(skill.marketplace); }
      if (!run(`claude plugin install ${skill.plugin}`)) failed.push(skill.name);
    } else if (skill.type === 'mcp') {
      // MCP servers ship their own binaries per OS; the installer only prints how to connect them (note).
      manual.push(skill.name);
    } else {
      if (!run(`npx -y skills add ${skill.source}${skill.skill ? ` --skill ${skill.skill}` : ''} -g -y`)) failed.push(skill.name);
    }
    if (skill.note) notes.push(`${skill.name}: ${skill.note}`);
  }
}
console.log('\n== 결과');
if (skipped.length) console.log(`Claude Code CLI(claude)가 없어 건너뛴 플러그인: ${skipped.join(', ')}`);
if (failed.length) console.log(`설치하지 못한 것: ${failed.join(', ')}`);
if (manual.length) console.log(`직접 설치할 MCP 서버(아래 안내): ${manual.join(', ')}`);
if (!skipped.length && !failed.length) console.log('모두 설치했습니다.');
for (const note of notes) console.log(note);
process.exit(failed.length ? 1 : 0);
