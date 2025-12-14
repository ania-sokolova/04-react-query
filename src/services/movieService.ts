import axios from "axios";
import type { Movie } from "../types/movie";

const TOKEN = import.meta.env.VITE_TMDB_TOKEN;

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${TOKEN}`,
    accept: "application/json",
  },
});

interface SearchResponse {
  results: Movie[];
  total_pages: number;
}

export async function searchMovies(
  query: string,
  page: number
): Promise<{ movies: Movie[]; totalPages: number }> {
  const { data } = await api.get<SearchResponse>("/search/movie", {
    params: {
      query,
      page,
      include_adult: false,
    },
  });

  return {
    movies: data.results,
    totalPages: data.total_pages,
  };
}
