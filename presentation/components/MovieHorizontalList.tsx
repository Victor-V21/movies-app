import { Movie } from "@/infraestructure/interfaces";
import React from "react";
import { FlatList, Text, View } from "react-native";
import MoviesPoster from "./movies/MoviesPoster";

interface Props {
  movies: Movie[];
  title?: string;
  loadNextPage?: () => void;
}

const MovieHorizontalList = ({ movies, title = "", loadNextPage }: Props) => {
  return (
    <View className={`${title ? "mb-2" : ""}`}>
      {title && (
        <Text className="text-2xl font-bold px-4 mb-2 text-cyan-800">
          {title}
        </Text>
      )}

      <FlatList
        horizontal
        data={movies}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={({ item }) => (
          <MoviesPoster id={item.id} poster={item.poster} smallPoster={true} />
        )}
        // Lgica del Scroll Infinito
        onEndReached={loadNextPage}
        onEndReachedThreshold={0.6}
        ListFooterComponent={() => (
          <View className="w-24 justify-center items-center"></View>
        )}
      />
    </View>
  );
};

export default MovieHorizontalList;
