const express = require('express')
const cors = require('cors')
require('dotenv').config()

const transportRoutes = require('./routes/transport')

const app = express()
app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.send('backend running')
})

app.use('/api/transport', transportRoutes)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`)
})

module.exports = app