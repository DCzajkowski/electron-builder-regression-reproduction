const sqlite3 = require('better-sqlite3-multiple-ciphers')
const { app } = require('electron/main')
const fs = require('node:fs')
const path = require('node:path')

app.whenReady().then(() => {
  const storagePath = path.join(process.cwd(), '../../dist')
  fs.mkdirSync(storagePath, { recursive: true })

  const dbPath = path.join(process.cwd(), `../../dist/database.sqlite`)
  const db = sqlite3(dbPath, {
    nativeBinding: require.resolve('better-sqlite3-multiple-ciphers/build/Release/better_sqlite3.node'),
  })

  db.close()

  console.log(`Database created at "${dbPath}". All working fine!`)
})
