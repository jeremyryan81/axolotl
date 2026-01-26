import express from 'express'

const app = express()
app.use(express.json())

app.get('/api/health', (_, res) => {
    res.json({ status: 'ok' })
})

app.get('/api/projects', (_, res) => {
    res.json([
        {
        id: 1,
        title: 'Axolotl',
        stack: ['Vue 3', 'Vite', 'Docker'],
        description: 'Frontend-focused portfolio project'
        }
    ])
})

app.listen(3000, () => {
    console.log('Backend running on http://localhost:3000')
})
