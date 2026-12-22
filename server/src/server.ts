import createApp from './app.ts'
import { openDatabase } from './config/database.ts'

const host = '127.0.0.1'
const port = Number(process.env.PORT ?? 3000)

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be a number between 1 and 65535.')
}

const db = openDatabase()
const app = createApp(db)

const server = app.listen(port, host, (error) => {
  if (error) {
    db.close()
    console.error('Could not start the server:', error.message)
    process.exitCode = 1
    return
  }

  console.log(`Server listening at http://${host}:${port}`)
})

server.once('close', () => db.close())
