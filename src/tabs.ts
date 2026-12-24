import { nextTick, ref } from 'vue'
import { fade } from './motion'

// Tablist behavior shared by Tour and Install: roving focus with arrow/Home/End keys, fade on switch.
// Expects element ids `<prefix>-tab-<id>` and `<prefix>-panel-<id>`.
export function useTabs<Id extends string>(prefix: string, ids: Id[], onSelect: (id: Id) => void) {
  const active = ref(0)

  async function select(i: number, focus = false) {
    if (focus) document.getElementById(`${prefix}-tab-${ids[i]}`)?.focus()
    if (i === active.value) return
    active.value = i
    onSelect(ids[i])
    await nextTick()
    const panel = document.getElementById(`${prefix}-panel-${ids[i]}`)
    if (panel) fade(panel)
  }

  function onKey(e: KeyboardEvent) {
    const n = ids.length
    const next = { ArrowRight: active.value + 1, ArrowLeft: active.value - 1 + n, Home: 0, End: n - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    void select(next % n, true)
  }

  return { active, select, onKey }
}
