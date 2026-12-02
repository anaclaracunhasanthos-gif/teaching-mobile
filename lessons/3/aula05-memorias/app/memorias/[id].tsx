import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { usarMemorias } from "../../src/registro";
export default function DetalheMemoria() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { memorias } = usarMemorias();
  const memoria = memorias.find((item) => String(item.id) === String(id));
  const voltar = () => router.replace("/");
  return <SafeAreaView style={s.tela}><ScrollView contentContainerStyle={s.conteudo}>
    <Text style={s.titulo}>{memoria ? memoria.titulo : "Memória não encontrada"}</Text>
    {memoria ? <>
      <Text style={s.texto}>Categoria: {memoria.categoria}</Text>
      <Text style={s.texto}>Comunidade: {memoria.comunidade}</Text>
      <Text style={s.texto}>{memoria.resumo}</Text>
    </> : <Text style={s.texto}>Este registro não existe. Volte para a lista.</Text>}
    <Pressable accessibilityRole="button" onPress={voltar} style={s.botao}><Text style={s.botaoTexto}>Voltar à lista</Text></Pressable>
  </ScrollView></SafeAreaView>;
}
const s = StyleSheet.create({ tela:{flex:1,backgroundColor:"#F8FAFC"},conteudo:{padding:24,gap:16},titulo:{fontSize:26,fontWeight:"800",color:"#166534"},texto:{fontSize:16,color:"#334155"},botao:{backgroundColor:"#166534",padding:16,borderRadius:10,minHeight:48},botaoTexto:{color:"#FFF",fontWeight:"700",textAlign:"center"} });
