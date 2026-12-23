import createApp from './app.ts'
import { openDatabase } from './db/database.ts'

const port = Number(process.env.PORT ?? 3000)
const db = openDatabase()
const app = createApp(db)

const server = app.listen(port, '127.0.0.1')
server.on('listening', () => {
  console.log(`Server listening at http://127.0.0.1:${port}`)
})
