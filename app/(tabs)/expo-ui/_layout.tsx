import { Stack } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="AnimationModifierScreen"
        options={{
          title: "AnimationModifierScreen",
        }}
      />
    </Stack>
  );
}
