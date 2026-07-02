// tauri-plugin-updater is not registered in this fork, so there is no
// download/install path; the check below always reports no update.
export type CheckOptions = Record<string, unknown>

export type Update = {
  version: string
  body?: string
  rawJson?: Record<string, unknown> | null
  close?: () => Promise<void>
}

export const checkForUpdate = async (
  _options?: CheckOptions,
): Promise<Update | null> => null
