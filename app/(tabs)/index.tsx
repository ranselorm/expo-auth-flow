import { Link, router } from "expo-router";
import React from "react";
import { Button, Text, TouchableOpacity, View } from "react-native";

const Home = () => {
  return (
    <View>
      <Text>Home</Text>
      <Link asChild push href="/modal">
        <Button title="Open Modal" />
      </Link>
      <TouchableOpacity onPress={() => router.push("/properties")}>
        <Text>Go to properties</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Home;
