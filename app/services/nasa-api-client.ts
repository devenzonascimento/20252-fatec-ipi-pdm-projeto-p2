import axios from 'axios'

export const nasaApiClient = axios.create({
  baseURL: 'http://localhost:3000'
})
