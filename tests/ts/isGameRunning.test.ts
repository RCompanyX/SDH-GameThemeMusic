import { expect, it, vi } from 'vitest'

const router = vi.hoisted(() => ({ RunningApps: [] as unknown[] | undefined }))
vi.mock('@decky/ui', () => ({ Router: router }))

import { isGameRunning } from '../../src/lib/isGameRunning'

it('detects games from lifetime events or from Steam itself', () => {
  expect(isGameRunning([])).toBe(false)
  expect(isGameRunning([620])).toBe(true)
  // Non-Steam games may be reported with app id 0
  expect(isGameRunning([0])).toBe(true)

  router.RunningApps = [{ appid: 620 }]
  expect(isGameRunning([])).toBe(true)

  router.RunningApps = undefined
  expect(isGameRunning([])).toBe(false)
})
