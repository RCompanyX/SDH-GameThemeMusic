import { Router } from '@decky/ui'

// gamesRunning only knows about games launched after the plugin loaded, so also
// ask Steam directly to catch games that were already running.
export const isGameRunning = (gamesRunning: number[]): boolean =>
  gamesRunning.length > 0 || !!Router?.RunningApps?.length
