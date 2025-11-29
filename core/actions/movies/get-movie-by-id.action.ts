
import { moviesApi } from "@/core/api/movie-api";
import { Movie } from "@/infraestructure/interfaces";
import { MovieMapper } from "@/infraestructure/mappers/movie.mapper";

export const getMovieByIdAction = async (id: number | string): Promise<Movie> => {
  
  console.log(`Llamando API: /movie/${id}`);

  try {
    const { data } = await moviesApi.get(`/${id}`);
    
    console.log("Data recibida:", data.title);

    return MovieMapper.fromtheMovieDbToMovie(data);
  } catch (error) {
    console.error("Error en getMovieByIdAction:", error);
    throw error;
  }
};