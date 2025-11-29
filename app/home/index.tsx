import { MainSlideShow } from "@/presentation/components";
import MovieHorizontalList from "@/presentation/components/MovieHorizontalList";
import { useMovies } from "@/presentation/hooks";
import React from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const HomeScreen = () => {
  const {
    isLoading,
    nowPlaying,
    popular,
    popularNextPage,
    topRated,
    topRatedNextPage,
    upcoming,
    upcomingNextPage,
  } = useMovies();

  const safeArea = useSafeAreaInsets();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator color={"purple"} size="large" />
      </View>
    );
  }

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={{ marginTop: safeArea.top }}
      className="bg-white"
    >
      <Text className="text-3xl font-bold px-4 mb-2 mt-2 text-cyan-500 text-center">
        Movies <Text className="text-sky-800">App</Text>
      </Text>

      <MainSlideShow movies={nowPlaying} />

      <MovieHorizontalList
        title="Populares"
        movies={popular}
        loadNextPage={popularNextPage}
      />

      <MovieHorizontalList
        title="Mejor Calificadas"
        movies={topRated}
        loadNextPage={topRatedNextPage}
      />

      <MovieHorizontalList
        title="Próximamente"
        movies={upcoming}
        loadNextPage={upcomingNextPage}
      />

      <View className="h-10" />
    </ScrollView>
  );
};

export default HomeScreen;
