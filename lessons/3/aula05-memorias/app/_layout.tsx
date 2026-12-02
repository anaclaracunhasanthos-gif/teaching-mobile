import { Stack } from "expo-router";
import { ProvedorMemorias } from "../src/registro";
export default function RootLayout() {
  return <ProvedorMemorias><Stack screenOptions={{ headerShown: false }} /></ProvedorMemorias>;
}
