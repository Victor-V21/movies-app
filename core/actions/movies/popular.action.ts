import { moviesApi } from "@/core/api/movie-api";
import { Movie } from "@/infraestructure/interfaces";
import { MovieMapper } from "@/infraestructure/mappers/movie.mapper";

// Ahora acepta el numero de pagina (page)
export const popularMovies = async (page: number = 1): Promise<Movie[]> => {
  try {
    const { data } = await moviesApi.get(`/popular`, {
      params: { page: page } 
    });
    
    return data.results.map(MovieMapper.fromtheMovieDbToMovie);
  } catch (error) {
    console.log(error);
    return [];
  }
};