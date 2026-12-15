// tauri-plugin-updater is not registered in this fork, so there is no
// download/install path; the check below always reports no update.
import type { DownloadEvent } from '@/services/bindings'

export type CheckOptions = Record<string, unknown>

// Mirrors @tauri-apps/plugin-updater Update. We never populate these, but the
// UI reads `.available` / `.body` / calls `.downloadAndInstall(cb)` after a
// successful check, so the stub must satisfy the same field contract.
export type Update = {
  available: boolean
  version: string
  body?: string
  rawJson?: Record<string, unknown> | null
  close?: () => Promise<void>
  downloadAndInstall?: (onEvent?: (event: DownloadEvent) => void) => Promise<void>
}

export const checkForUpdate = async (
  _options?: CheckOptions,
): Promise<Update | null> => null
