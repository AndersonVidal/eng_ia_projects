import { createServer } from "./server.ts"

const app = createServer()

await app.listen({ port: 3000, host: '0.0.0.0' })
console.log('server running at 3000')
app.log.info(`Server listening on http://localhost:3000`)
