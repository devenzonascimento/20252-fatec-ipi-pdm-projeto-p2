import { nasaApiClient } from "./nasa-api-client";
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface PhotoOfTheDay {
  imageUrl: string
  date: string
}

const key = 'photos-of-the-day'

export async function getPhotosOfTheDayService() {
  const todayDate = getTodayDate()

  const value = await AsyncStorage.getItem(key)

  const photos = JSON.parse(value ?? '[]') as PhotoOfTheDay[]

  const photoOfToday = photos.filter(p => p.date === todayDate)

  if (photoOfToday.length === 0) {
    const { data } = await nasaApiClient.get('/photo-of-the-day')

    for (const photo of photos) {
      if (photo.imageUrl === data.imageUrl) {
        return photos
      }
    }

    photos.push({ imageUrl: data.imageUrl, date: todayDate })
    
    const jsonValue = JSON.stringify(photos)

    await AsyncStorage.setItem(key, jsonValue)
  }

  return photos
}

function getTodayDate() {
  const date = new Date()

  const day = date.getDate()

  const month = date.getMonth() + 1

  const year = date.getFullYear()

  return `${day}/${month}/${year}`
}
