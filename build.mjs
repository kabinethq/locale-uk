// The runtime language pack (`loadPlugins`): `uk.json` and a `plugin.json` without a module, in `KABINET_PLUGIN_DIR`.
// The file's URL carries a version (no stale cache) and the manifest its SRI hash, as a theme's build does.
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const outDir = resolve(process.env.KABINET_PLUGIN_DIR ?? 'dist/plugin')
const json = readFileSync(new URL('src/uk.json', import.meta.url))
const hash = (algorithm, encoding) => createHash(algorithm).update(json).digest(encoding)

mkdirSync(outDir, { recursive: true })
writeFileSync(join(outDir, 'uk.json'), json)
const manifest = {
  name: 'uk',
  messages: { uk: { file: `uk.json?v=${hash('sha256', 'hex').slice(0, 12)}`, integrity: `sha384-${hash('sha384', 'base64')}` } },
}
writeFileSync(join(outDir, 'plugin.json'), JSON.stringify(manifest, null, 2) + '\n')
