/** Public dsh commands using the immutable runtime carried by the Desktop installation. */

import { readFileSync } from 'node:fs'
import { basename, delimiter, dirname, join, resolve } from 'node:path'
import { runCli } from '@deepseek-ai/dsh/lib/bin.js'

/**
 * Locate the archive containing a packaged runtime.
 * @param runtimeDir - Prepared or ASAR-contained runtime directory.
 * @returns Parent archive path, or undefined for a prepared directory.
 */
export function runtimeArchivePath(runtimeDir: string): string | undefined {
  const parent = dirname(runtimeDir)
  return basename(parent) === 'app.asar' ? parent : undefined
}

/**
 * Run the ordinary CLI with Desktop's bundled package manager and reserved-profile plugin access.
 * @param supportDir - Physical Desktop runtime directory containing the primary-runtime payload and Node launchers.
 * @param archive - Packaged Desktop archive providing its application manifest, if any.
 * @returns Completion of the selected CLI command; profile plugins own their process lifetime.
 */
export async function runDesktopCli(supportDir: string, archive?: string): Promise<void> {
  if (archive !== undefined && !process.env.DSH_HOME?.trim()) {
    const manifest: unknown = JSON.parse(readFileSync(join(archive, 'package.json'), 'utf8'))
    if (typeof manifest === 'object' && manifest !== null && 'dshDesktopDefaultHome' in manifest
      && typeof manifest.dshDesktopDefaultHome === 'string') process.env.DSH_HOME = manifest.dshDesktopDefaultHome
  }
  await runCli({
    manageDesktopProfile: true,
    packageManager: {
      command: process.execPath,
      args: ['--expose-internals', join(supportDir, 'primary-runtime', 'dependencies', 'pnpm', 'bin', 'pnpm.mjs')],
      env: {
        ELECTRON_RUN_AS_NODE: '1',
        DSH_DESKTOP_NODE_EXECUTABLE: process.execPath,
        PATH: `${join(supportDir, 'bin')}${delimiter}${process.env.PATH ?? ''}`,
      },
    },
  })
}

if (import.meta.main) {
  if (process.platform === 'win32') {
    const { installWindowsCliSignals } = await import('./windows-cli-signals.ts')
    await installWindowsCliSignals()
  }
  const runtimeDir = resolve(import.meta.dirname, '../../../..')
  const archive = runtimeArchivePath(runtimeDir)
  await runDesktopCli(join(dirname(archive ?? runtimeDir), 'runtime'), archive)
}
