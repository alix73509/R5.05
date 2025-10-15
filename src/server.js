import express from 'express'

/*const PORT = 8080

const server = http.createServer((req,res) => {
    res.end('Hello World !')
})

server.listen(PORT, 'localhost', () => {
    console.log(`Serveur running at http://localhost:${PORT}/"`)
})
    */

const PORT = process.env.PORT || 3000

const app = express()

app.use(express.json)

app.get("/questions", (req, res) => {
    
    res.status(200).send([{
        id: "1",
        question: 'qui est le plus beau de tout les rebeux ?',
        answer: 'Arouf',
    },
    ])
})

app.post('/questions', (req, res) => {
    const { question, answer } = req.body

    if (!question || !answer) {
        return res.status(400).send({
            error: "tié pas un tigre"
        })
    }

    res.status(201).send({
        message: 'yes is a new question',
    })
})

app.delete('/questions/:id', (req,res) => {
    const {id} = req.params
    res.status(200).send({
        message: `questions deleted`
    })
})

app.listen(PORT, 'localhost', () => {
    console.log(`Serveur running at http://localhost:${PORT}/"`)
})