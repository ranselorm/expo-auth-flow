import { Link, router } from "expo-router";
import React from "react";
import { Button, Text, TouchableOpacity, View } from "react-native";

const Login = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        // backgroundColor: "red",
      }}
    >
      <Text>Login</Text>

      <Link asChild push href="/modal">
        <Button title="Open Modal" />
      </Link>

      <TouchableOpacity onPress={() => router.push("/properties")}>
        <Text>Go to properties</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;
