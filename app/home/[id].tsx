import { useMovies } from "@/presentation/hooks/useMovies";
import { Ionicons } from "@expo/vector-icons"; // Iconos nativos de Expo
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

const MovieScreen = () => {
  const { id } = useLocalSearchParams();
  const { movie, isLoadingMovie } = useMovies(Number(id));

  if (isLoadingMovie) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#a855f7" />
      </View>
    );
  }

  if (!movie) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Text className="text-lg text-gray-500">
          No se encontró información.
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      {/* Boton de regresar */}
      <View className="absolute z-10 top-12 left-4">
        <Pressable
          onPress={() => router.back()}
          className="bg-white/80 rounded-full p-2 backdrop-blur-md"
        >
          <Ionicons name="arrow-back" size={24} color="black" />
        </Pressable>
      </View>

      <ScrollView
        className="flex-1"
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full h-[55vh] relative shadow-xl shadow-black/80">
          <Image
            source={{ uri: movie.poster }}
            className="w-full h-full"
            resizeMode="cover"
          />
          <View className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-black/40 to-transparent" />
        </View>

        <View className="-mt-10 bg-white rounded-t-[30px] px-6 pt-8 pb-10 shadow-2xl">
          {/* Fila Superior: Rating y Título */}
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-1 mr-4">
              <Text className="text-3xl font-extrabold text-slate-800 leading-tight">
                {movie.title}
              </Text>
            </View>
            {/* Rating */}
            <View className="flex-col items-center justify-center bg-yellow-100 px-3 py-1 rounded-xl">
              <Text className="text-xl font-bold text-yellow-600">
                ★ {movie.rating.toFixed(1)}
              </Text>
            </View>
          </View>

          {/* Descripción */}
          <View>
            <Text className="text-xl font-bold text-slate-800 mb-3">
              Sinopsis
            </Text>
            <Text className="text-base text-slate-600 leading-7 tracking-wide text-justify">
              {movie.description}
            </Text>
          </View>

          {/* Espacio extra abajo */}
          <View className="h-10" />
        </View>
      </ScrollView>
    </View>
  );
};

export default MovieScreen;
