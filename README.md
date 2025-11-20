# electron-builder reproduction

Reproduction for https://github.com/electron-userland/electron-builder/issues/9350#issuecomment-3554605750.

To reproduce:

1. `yarn`
2. `yarn workspace app1 rebuild:deps`
3. `yarn workspace app1 serve`

With `26.0.12` the output:

```
Database created at "/project/dist/database.sqlite". All working fine!
```

With `26.0.13` the output:

```
(node:27749) UnhandledPromiseRejectionWarning: Error: The module '/project/node_modules/better-sqlite3-multiple-ciphers/build/Release/better_sqlite3.node'
was compiled against a different Node.js version using
NODE_MODULE_VERSION 127. This version of Node.js requires
NODE_MODULE_VERSION 136. Please try re-compiling or re-installing
the module (for instance, using `npm rebuild` or `npm install`).
```

When changing electron-version when debugging:

1. Change version of electron-builder in apps/app1/package.json
2. `rm -rf node_modules/better-sqlite3-multiple-ciphers && yarn && yarn workspace app1 rebuild:deps`
