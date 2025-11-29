import {
  nowPlayingAction,
  popularMovies,
  topRatedMovies,
} from "@/core/actions/movies";
import { getMovieByIdAction } from "@/core/actions/movies/get-movie-by-id.action";
import { upcomingMoviesAction } from "@/core/actions/movies/upcomming.action";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

// 1. CAMBIO: El 'id' ahora es opcional (number | undefined)
export const useMovies = (id?: number) => {
  const nowPlayingQuery = useQuery({
    queryKey: ["movies", "now-playing"],
    queryFn: nowPlayingAction,
    staleTime: 1000 * 60 * 60 * 24,
  });

  const popularQuery = useInfiniteQuery({
    queryKey: ["movies", "popular"],
    queryFn: ({ pageParam }) => popularMovies(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length > 0 ? allPages.length + 1 : undefined,
    staleTime: 1000 * 60 * 60 * 24,
  });

  const topRatedQuery = useInfiniteQuery({
    queryKey: ["movies", "top-rated"],
    queryFn: ({ pageParam }) => topRatedMovies(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length > 0 ? allPages.length + 1 : undefined,
    staleTime: 1000 * 60 * 60 * 24,
  });

  const upcomingQuery = useInfiniteQuery({
    queryKey: ["movies", "upcoming"],
    queryFn: ({ pageParam }) => upcomingMoviesAction(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length > 0 ? allPages.length + 1 : undefined,
    staleTime: 1000 * 60 * 60 * 24,
  });

  // Query de Película Individual
  const movieQuery = useQuery({
    queryKey: ["movie", id],
    // Usamos 'id!' para decirle a TS que confiamos en que existe si entra aquí
    queryFn: () => getMovieByIdAction(id!),
    staleTime: 1000 * 60 * 60 * 24,
    // 2. CAMBIO CRÍTICO: 'enabled'
    // Esta query solo corre si 'id' tiene un valor real.
    // Si es undefined (como en el Home), esta query se pausa automáticamente.
    enabled: !!id,
  });

  return {
    movie: movieQuery.data,
    isLoadingMovie: movieQuery.isLoading,

    // Lógica de carga combinada
    isLoading:
      nowPlayingQuery.isLoading ||
      popularQuery.isLoading ||
      topRatedQuery.isLoading ||
      upcomingQuery.isLoading,

    nowPlaying: nowPlayingQuery.data ?? [],

    popular: popularQuery.data?.pages.flat() ?? [],
    popularNextPage: popularQuery.fetchNextPage,

    topRated: topRatedQuery.data?.pages.flat() ?? [],
    topRatedNextPage: topRatedQuery.fetchNextPage,

    upcoming: upcomingQuery.data?.pages.flat() ?? [],
    upcomingNextPage: upcomingQuery.fetchNextPage,
  };
};
