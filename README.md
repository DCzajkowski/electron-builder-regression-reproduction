# electron-builder reproduction

Reproduction for https://github.com/electron-userland/electron-builder/issues/9350#issuecomment-3554605750.

To reproduce:

1. `yarn`
2. `yarn workspace app1 rebuild:deps`
3. `yarn workspace app1 serve`

When changing electron-version when debugging:

1. Change version of electron-builder in apps/app1/package.json
2. `rm -rf node_modules/better-sqlite3-multiple-ciphers && yarn && yarn workspace app1 rebuild:deps`
