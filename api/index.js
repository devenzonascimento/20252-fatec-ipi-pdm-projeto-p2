import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import axios from 'axios'
import { findTheLightestImage } from './utils/find-the-lightest-image.js'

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

app.get('/search', async (req, res) => {
  const { query, year } = req.query

  const { data } = await axios.get(
    'https://images-api.nasa.gov/search',
    {
      params: {
        q: query,
        media_type: 'image',
        year_start: year,
        year_end: year,
        page_size: 10,
      }
    }
  )

  const formattedData =  data.collection.items.map(item => {
    const data = item.data?.[0] || {}
    const links = item.links || []

    return {
      title: data.title || "",
      description: data.description || "",
      imageUrl: findTheLightestImage(links),
    }
  })

  res.json({ result: formattedData })
})

const PORT = 3000

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
