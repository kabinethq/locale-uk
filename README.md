# @kabinet/locale-uk

Ukrainian for the [kabinet](https://kabinethq.com) panel: every piece of the panel's own text (buttons, notices,
the pager, dialogs). The panel speaks English without it. Labels, options and validation messages come from your
backend, in its language.

## Install in a build

```ts
import { createKabinet } from '@kabinet/vue'
import uk from '@kabinet/locale-uk'

createKabinet({ plugins: [uk] }).mount('#app')
```

## Install at runtime

A language pack is plain JSON, so it needs no rebuild of the panel and no Vue version to match. With Laravel:

```sh
php artisan kabinet:plugin install @kabinet/locale-uk
```

Elsewhere, build it into the panel's plugins folder:

```sh
KABINET_PLUGIN_DIR=/path/to/panel/public/plugins/uk node build.mjs
```

This writes `uk.json` and a `plugin.json` (the file with its `integrity`) there. Add `"uk/"` to the panel's
`plugins.json` and load it with `createKabinet({ plugins: await loadPlugins('/plugins/plugins.json') })`.

## Which language shows

The backend's, when its bootstrap names one (`locale`; Laravel: `app.locale`), else `createKabinet({ locale })`,
else the browser's. `uk-UA` uses `uk`. Text missing from the pack shows in English.
More: [languages](https://kabinethq.com/guide/frontend#languages).

## Reword or add

A plugin's `messages` are keyed by the English text; a later plugin wins. To change a few words, add your own:

```ts
createKabinet({ plugins: [uk, { messages: { uk: { Save: 'Записати' } } }] })
```

## License

MIT
