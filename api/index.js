import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import axios from 'axios'

dotenv.config()

const app = express()

app.use(cors())

app.get('/photo-of-the-day', async (req, res) => {
  const { data } = await axios.get(
    'https://api.nasa.gov/planetary/apod',
    { params: { api_key: process.env.NASA_API_KEY } }
  )

  res.json({ imageUrl: data.url })
})

const PORT = 3000

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
