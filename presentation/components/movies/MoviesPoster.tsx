import { Href, router } from "expo-router"; // <--- 1. Importa Href
import React from "react";
import { Image, Pressable } from "react-native";

interface Props {
  poster: string;
  id: number;
  smallPoster?: boolean;
  className?: string;
}

const MoviesPoster = ({
  id,
  poster,
  smallPoster = false,
  className,
}: Props) => {
  return (
    <Pressable
      className={`active:opacity-90 px-2 ${className}`}
      onPress={() => router.push(`/home/${id}` as Href)}
    >
      <Image
        source={{ uri: `${poster}` }}
        className="shadow-lg rounded-2xl w-full h-full"
        style={{
          width: smallPoster ? 85 : 150,
          height: smallPoster ? 130 : 250,
        }}
        resizeMode="cover"
      />
    </Pressable>
  );
};

export default MoviesPoster;
