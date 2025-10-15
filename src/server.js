import http from 'http'

const PORT = 8080

const server = http.createServer((req,res) => {
    res.end('Hello World !')
})

server.listen(PORT, 'localhost', () => {
    console.log(`Serveur running at http://localhost:${PORT}/"`)
})