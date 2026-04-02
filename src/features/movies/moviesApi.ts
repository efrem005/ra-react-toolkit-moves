import type { MovieDetails, SearchResponse } from "../../types/movie"

const API_KEY = import.meta.env.VITE_OMDB_API_KEY as string
const BASE_URL = "https://www.omdbapi.com"

export const moviesAPI = {

  searchMovies: async (
    query: string,
    page = 1,
  ): Promise<SearchResponse> => {
    const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page.toString()}`

    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`Network error: ${response.status.toString()}`)
      }
      return (await response.json()) as SearchResponse
    } catch (error) {
      if (error instanceof TypeError && error.message.includes("fetch")) {
        throw new Error("Нет подключения к интернету. Проверьте соединение.")
      }
      throw error
    }
  },



  getMovieDetails: async (imdbId: string): Promise<MovieDetails> => {
    const url = `${BASE_URL}?apikey=${API_KEY}&i=${imdbId}`

    try {
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error("Failed to fetch movie details")
      }
      return (await response.json()) as MovieDetails
    } catch (error) {
      if (error instanceof TypeError && error.message.includes("fetch")) {
        throw new Error("Нет подключения к интернету. Проверьте соединение.")
      }
      throw error
    }
  },
}
