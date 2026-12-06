import { mkdtemp, mkdir, readFile, realpath, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runInNewContext } from 'node:vm'
import { build, loadConfigFromFile, type Plugin } from 'vite'
import { expect, it, onTestFinished, vi } from 'vitest'

it.each([undefined, 'Owlna & Shop'])('keeps initial HTML and client title in sync for %s', async (override) => {
  vi.stubEnv('DSH_CLIENT_TITLE', override)
  onTestFinished(() => { vi.unstubAllEnvs() })
  const expected = override ?? 'Ada X'
  const loaded = await loadConfigFromFile({ command: 'build', mode: 'production' },
    fileURLToPath(new URL('../vite.ada-x.config.ts', import.meta.url)))
  const titlePlugin = loaded?.config.plugins?.find((p): p is Plugin =>
    !!p && typeof p === 'object' && 'name' in p && p.name === 'dsh-client-document-title')
  if (!titlePlugin || !loaded?.config.define) throw new Error('Missing client title configuration')

  const root = await mkdtemp(join(await realpath(tmpdir()), 'ada-x-title-'))
  onTestFinished(() => rm(root, { recursive: true, force: true }))
  await writeFile(join(root, 'index.html'), await readFile(new URL('../index.html', import.meta.url)))
  await mkdir(join(root, 'src'))
  await writeFile(join(root, 'src/main.ts'), 'document.title = process.env.DSH_CLIENT_TITLE')
  await build({ configFile: false, root, plugins: [titlePlugin], define: loaded.config.define, logLevel: 'silent',
    build: { modulePreload: false, rollupOptions: { output: { entryFileNames: 'title.js' } } } })
  const html = await readFile(join(root, 'dist/index.html'), 'utf8')
  expect(html).toContain('<title>' + expected.replaceAll('&', '&amp;') + '</title>')
  expect(html).toContain('name="apple-mobile-web-app-title" content="Ada X"')
  const document = { title: '' }
  runInNewContext(await readFile(join(root, 'dist/title.js'), 'utf8'), { document })
  expect(document.title).toBe(expected)
})
