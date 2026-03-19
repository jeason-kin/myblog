import type { MarkdownRenderer } from 'vitepress'

export function terminalPlugin(md: MarkdownRenderer) {
  const defaultFence = md.renderer.rules.fence!

  md.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    const lang = token.info.trim().split(/\s+/)[0] || 'text'
    const rawHtml = defaultFence(tokens, idx, options, env, self)

    return `<div class="terminal-window">
  <div class="terminal-header">
    <span class="terminal-dot red"></span>
    <span class="terminal-dot yellow"></span>
    <span class="terminal-dot green"></span>
    <span class="terminal-lang">${md.utils.escapeHtml(lang)}</span>
  </div>
  <div class="terminal-body">${rawHtml}</div>
</div>`
  }
}
