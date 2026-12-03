// Stop hook: block a turn that ends by offering a step instead of doing it.
// See "Finishing a turn" in CLAUDE.md. Fails open: any error lets the stop through.
const fs = require('fs')

const OFFER = /\b(want me to|should i\b|shall i\b|do you want me to|would you like me to|say the word|say \**"?go\b"?\**|say \**"?continue\b"?\**|tell me (when|to|if)\b|let me know if|if you('d)? like)/i

const lastAssistantText = input => {
  if (typeof input.last_assistant_message === 'string') return input.last_assistant_message
  const lines = fs.readFileSync(input.transcript_path, 'utf8').trimEnd().split('\n')
  for (let i = lines.length - 1; i >= 0; i--) {
    let o
    try { o = JSON.parse(lines[i]) } catch { continue }
    if (o.type === 'user' && !o.isMeta && typeof o.message?.content === 'string') return ''
    if (o.type !== 'assistant' || o.isSidechain) continue
    const text = (o.message?.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n')
    if (text.trim()) return text
  }
  return ''
}

// Drafts (an email, a message to send) sit in code fences, blockquotes or between --- rules;
// a question inside one is the draft's, not an offer to the user.
const ownWords = text => text
  .replace(/```[\s\S]*?```/g, '')
  .replace(/^>.*$/gm, '')
  .split(/^[ \t]*(?:---|\*\*\*|___)[ \t]*$/m)
  .pop()

const check = input => {
  if (input.stop_hook_active) return null
  const tail = ownWords(lastAssistantText(input)).slice(-600)
  const hit = tail.match(OFFER)
  if (!hit) return null
  return {
    decision: 'block',
    reason: `Your reply ends with an offer ("${hit[0]}"). Per "Finishing a turn" in CLAUDE.md: if that step is in scope and the Sort block does not block it, do it now. If it truly needs the user (login, secret, taste call, repo not owned, irreversible), restate it as a block with its reason and stop.`,
  }
}

if (require.main === module) {
  let raw = ''
  process.stdin.on('data', c => (raw += c)).on('end', () => {
    try {
      const out = check(JSON.parse(raw))
      if (out) process.stdout.write(JSON.stringify(out))
    } catch {}
  })
}

module.exports = { check, OFFER }
