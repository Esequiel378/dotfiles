const test = require('node:test')
const assert = require('node:assert')
const { check } = require('./offer-guard.js')

const msg = last_assistant_message => ({ last_assistant_message })

test('blocks a turn that ends with an offer', () => {
  for (const m of [
    'PR #70 is open. Say the word and I\'ll merge it.',
    'Want me to file these as tickets?',
    'Say **go** to start.',
    'Once the runner is back, say "continue".',
    'I can merge it now as a squash, if you\'d like.',
  ]) assert.equal(check(msg(m))?.decision, 'block', m)
})

test('lets a plain report through', () => {
  assert.equal(check(msg('Merged #70. Main CI is green. Not checked: the Mac install.')), null)
})

test('never blocks twice in a row', () => {
  assert.equal(check({ ...msg('Want me to merge it?'), stop_hook_active: true }), null)
})

test('ignores offers inside drafted text', () => {
  const email = 'Hi,\n\n3. Is there anything I need to do, or should I just wait?\n\nBest,\nE'
  for (const m of [
    `Here's the draft:\n\n---\n\n${email}\n\n---\n\nCheck your deadline before you send it.`,
    `Draft:\n\n\`\`\`\n${email}\n\`\`\`\n\nSend it today.`,
    `Draft:\n\n> Should I just wait?\n\nSend it today.`,
  ]) assert.equal(check(msg(m)), null, m)
})

test('still blocks an offer after drafted text', () => {
  assert.equal(check(msg('Draft:\n\n---\n\nHi\n\n---\n\nWant me to send it?'))?.decision, 'block')
})
