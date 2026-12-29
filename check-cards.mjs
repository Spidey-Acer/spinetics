import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const html = readFileSync('src/content/body.html', 'utf8')
const cards = html.split('<div class="card">').slice(1)
const names = { css: 'CSS', react: 'React', prompt: 'Prompt' }
let css = 0
let react = 0

for (const [i, card] of cards.entries()) {
  const where = 'Card ' + (i + 1)
  const tabs = [...card.matchAll(/<button class="code-tab[^"]*" data-lang="(\w+)">([^<]*)<\/button>/g)]
  const samples = [...card.matchAll(/<pre\s+data-lang="(\w+)"[^>]*><code>([\s\S]*?)<\/code><\/pre>/g)]
  assert.equal(tabs.length, (card.match(/class="code-tab[ "]/g) ?? []).length, where + ' tab markup')
  const langs = samples.map(m => m[1])
  assert.deepEqual(langs, langs.includes('react') ? ['css', 'react', 'prompt'] : ['css', 'prompt'], where)
  assert.deepEqual(tabs.map(m => m[1]), langs, where + ' tabs')
  for (const [, lang, code] of samples) assert.ok(code.trim(), where + ' empty ' + lang)
  const labels = langs.map(lang => names[lang])
  assert.deepEqual(tabs.map(m => m[2]), labels, where + ' tab names')
  assert.ok(card.includes('<div class="samples mono">' + labels.join(' · ') + '</div>'), where + ' label')
  css += langs.filter(lang => lang === 'css').length
  react += langs.filter(lang => lang === 'react').length
}

const totals = cards.length + ' cards · ' + css + ' CSS samples · ' + react + ' React samples'
console.log(totals)
const readme = readFileSync('README.md', 'utf8')
assert.ok(readme.includes('**' + totals + '**'), 'README totals differ')
assert.ok(readme.includes('The ' + (cards.length - react) + ' cards without React'), 'README remainder differs')
assert.ok(html.includes(totals), 'Footer totals differ')
