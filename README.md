# electron-builder reproduction

Reproduction for https://github.com/electron-userland/electron-builder/issues/9350#issuecomment-3554605750.

To reproduce, run:

```bash
rm -rf node_modules/better-sqlite3-multiple-ciphers && yarn && DEBUG=electron-builder yarn workspace app1 rebuild:deps
```
