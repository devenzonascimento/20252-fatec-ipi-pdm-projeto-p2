import { nasaApiClient } from "./nasa-api-client";

export interface PhotoOfSearchResult {
  title: string
  description: string
  imageUrl: string
}

export async function searchPhotosService(
  { query, year }: { query: string, year: number }
) {
  const { data } = await nasaApiClient.get('/search', { params: { query, year }})

  return data.result as PhotoOfSearchResult[]
}
