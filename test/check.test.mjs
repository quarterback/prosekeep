import test from 'node:test';
import assert from 'node:assert/strict';
import { lintSource, changedLines, collectFiles, configAt } from '../src/check.mjs';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const issues=(text,file='test.md',options={})=>lintSource(file,text,options).map(x=>x.rule);
test('clean technical prose passes',()=>assert.deepEqual(issues('The server checks the request before sending it.'),[]));
test('stock vocabulary',()=>assert.ok(issues('The work will unlock many opportunities.').includes('STYLE-01')));
test('staged intro',()=>assert.ok(issues('In this essay, we explore events.').includes('STYLE-02')));
test('negative contrast',()=>assert.ok(issues('It is not just a record but a revolution.').includes('STYLE-03')));
test('prose em dash',()=>assert.ok(issues('The event started—without warning.').includes('STYLE-04')));
test('numeric range en dash is accepted',()=>assert.ok(!issues('During 2024–2026 the system grew.').includes('STYLE-04')));
test('day first date',()=>assert.ok(issues('It happened 17 October 2026.').includes('STYLE-05')));
test('vague Markdown links',()=>assert.ok(issues('[Learn more](https://example.org)').includes('STYLE-06')));
test('vague HTML links',()=>assert.ok(issues('<a href="/blog/">Click here</a>','post.html').includes('STYLE-06')));
test('generic headings',()=>assert.ok(issues('## Why it matters').includes('STYLE-07')));
test('frontmatter and code fences ignored',()=>assert.deepEqual(issues('---\ntitle: Why it matters\n---\n```\nIn this essay\n```\nActual text.'),[]));
test('quoted examples ignored',()=>assert.deepEqual(issues('> In this essay, we delve into things.'),[]));
test('only changed lines checked',()=>assert.deepEqual(issues('In this essay, we explore.\nA useful plain sentence.','post.md',{selectedLines:[2]}),[]));
test('rule can be disabled',()=>assert.deepEqual(issues('It will unlock something.','post.md',{rules:{'STYLE-01':false}}),[]));
test('recursive file collection excludes node_modules',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'editorial-'));
 try {fs.writeFileSync(path.join(dir,'a.md'),'Plain');fs.mkdirSync(path.join(dir,'node_modules'));fs.writeFileSync(path.join(dir,'node_modules','bad.md'),'Bad');
 const found=collectFiles(['.'],dir,configAt(dir));assert.equal(found.length,1);}
 finally {fs.rmSync(dir,{recursive:true,force:true});}
});
test('git diff maps added lines',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'editorial-git-'));
 const git=(...a)=>execFileSync('git',a,{cwd:dir,encoding:'utf8'});
 try {git('init','-q');git('config','user.email','test@example.invalid');git('config','user.name','Test');fs.writeFileSync(path.join(dir,'a.md'),'Old text.\n');git('add','.');git('commit','-qm','initial');
 fs.writeFileSync(path.join(dir,'a.md'),'Old text.\nIn this essay we look closer.\n');git('add','.');git('commit','-qm','change');
 assert.deepEqual([...changedLines('HEAD~1',dir).get('a.md')],[2]);}
 finally {fs.rmSync(dir,{recursive:true,force:true});}
});

const slop = { rules: Object.fromEntries(Array.from({ length: 9 }, (_, i) => [`SLOP-0${i + 1}`, true])) };
const slopIssues = (text) => issues(text, 'notes.md', slop);
test('slop rules stay off unless a profile turns them on', () => assert.deepEqual(issues('Flagg is expected to revitalize the franchise.'), []));
test('SLOP-01 hype label', () => assert.ok(slopIssues('He was the most anticipated Duke prospect in years.').includes('SLOP-01')));
test('SLOP-02 empty outcome verdict', () => assert.ok(slopIssues('Flagg should revitalize the franchise.').includes('SLOP-02')));
test('SLOP-03 vague authority', () => assert.ok(slopIssues('The draft is widely seen as the best of the decade.').includes('SLOP-03')));
test('SLOP-04 outcome editorializing', () => assert.ok(slopIssues('Detroit finished empty-handed despite 14.0% odds.').includes('SLOP-04')));
test('SLOP-05 superlative filler', () => assert.ok(slopIssues('Wall became one of the fastest point guards.').includes('SLOP-05')));
test('SLOP-06 generation praise', () => assert.ok(slopIssues('The best big man of his generation.').includes('SLOP-06')));
test('SLOP-07 future guessing', () => assert.ok(slopIssues('Flagg is expected to start.').includes('SLOP-07')));
test('SLOP-08 stock transition', () => assert.ok(slopIssues('Houston won the lottery, an early sign that odds do not decide it.').includes('SLOP-08')));
test('SLOP-09 unanchored time claim', () => assert.ok(slopIssues('One of the deepest drafts in recent memory.').includes('SLOP-09')));
test('slop profile turns every slop rule on', () => {
  const profile = JSON.parse(fs.readFileSync(new URL('../profiles/slop.json', import.meta.url), 'utf8'));
  for (let i = 1; i <= 9; i++) assert.equal(profile.rules[`SLOP-0${i}`], true);
  assert.ok(profile.standards.includes('ai-slop-patterns'));
  for (const id of ['18f-content', 'federal-plain-language', 'accessible-content', 'ai-writing']) assert.ok(profile.standards.includes(id));
});
test('plain factual draft notes pass the slop rules', () => assert.deepEqual(slopIssues('Seattle picked second and took Kevin Durant.'), []));
