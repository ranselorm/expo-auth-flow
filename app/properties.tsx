import { router } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";

const PropertiesScreen = () => {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Properties</Text>
      <Button title="Go Back" onPress={() => router.back()} />
    </View>
  );
};

export default PropertiesScreen;
