import React from "react";
import { SafeAreaView, ScrollView, Text } from "react-native";
import Renderer from "../core/renderer/Renderer";
import { isScreen } from "../core/schema";
import home from "../schemas/home.json";

const SDUIScreen = () => {
  const screen: unknown = home;
  if (!isScreen(screen)) return <Text>Unsupported home screen configuration</Text>;
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        <Renderer components={screen.components} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default SDUIScreen;
