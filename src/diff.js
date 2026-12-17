import { diffLines } from 'diff'

/**
 * Compare two versions of code and summarize how many lines were added and removed.
 */
export function computeDiffInfo(oldCode, newCode) {
  const parts = diffLines(oldCode, newCode)
  let added = 0
  let removed = 0

  for (const part of parts) {
    const count =
      part.count ??
      part.value.split('\n').length - (part.value.endsWith('\n') ? 1 : 0)

    if (part.added) {
      added += count
    } else if (part.removed) {
      removed += count
    }
  }

  return { added, removed }
}
