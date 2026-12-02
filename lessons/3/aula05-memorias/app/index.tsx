import { useRouter } from "expo-router";
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CartaoMemoria } from "../components/CartaoMemoria";
import { usarMemorias } from "../src/registro";

export default function Index() {
  const router = useRouter();
  const { memorias } = usarMemorias();

  return (
    <SafeAreaView style={styles.tela}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <View style={styles.cabecalho}>
          <View style={styles.identidade}>
            <Text style={styles.marca}>IFMA · PROTÓTIPO DIDÁTICO</Text>
            <Text style={styles.titulo}>Memórias Quilombolas</Text>
          </View>
          <Image
            source={require("../assets/images/arquivo-didatico.png")}
            style={styles.imagem}
            resizeMode="contain"
            accessible={false}
          />
        </View>
        <Text style={styles.introducao}>Selecione um registro fictício para abrir os detalhes.</Text>

        <Pressable accessibilityRole="button" onPress={() => router.push("/memorias/nova")} style={styles.novoBotao}>
          <Text style={styles.novoTexto}>Cadastrar nova memória</Text>
        </Pressable>
        <View style={styles.lista}>
          {memorias.map((memoria) => (
            <CartaoMemoria
              key={memoria.id}
              memoria={memoria}
              selecionada={false}
              aoSelecionar={(id) => router.push({ pathname: "/memorias/[id]", params: { id: String(id) } })}
            />
          ))}
        </View>
        <Text style={styles.aviso}>DADOS FICTÍCIOS · Não representam comunidades ou acontecimentos reais.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#F8FAFC" },
  conteudo: { padding: 20, paddingBottom: 36, width: "100%", maxWidth: 720, alignSelf: "center" },
  cabecalho: { alignItems: "center", flexDirection: "row", justifyContent: "space-between", gap: 16 },
  identidade: { flex: 1 },
  imagem: { width: 76, height: 76 },
  marca: { color: "#B91C1C", fontSize: 12, fontWeight: "700" },
  titulo: { color: "#166534", fontSize: 30, fontWeight: "800", marginTop: 6 },
  introducao: { color: "#334155", fontSize: 16, lineHeight: 23, marginTop: 8 },
  lista: { marginTop: 20 },
  novoBotao: { marginTop: 16, backgroundColor: "#166534", padding: 16, borderRadius: 10, minHeight: 48 },
  novoTexto: { color: "#FFFFFF", fontWeight: "700", textAlign: "center" },
  detalhes: { backgroundColor: "#166534", borderRadius: 12, marginTop: 8, padding: 18 },
  rotulo: { color: "#DCFCE7", fontSize: 12, fontWeight: "700" },
  tituloDetalhes: { color: "#FFFFFF", fontSize: 20, fontWeight: "800", marginTop: 5 },
  texto: { color: "#F0FDF4", fontSize: 15, lineHeight: 22, marginTop: 8 },
  vazio: { color: "#64748B", fontSize: 15, marginTop: 10, textAlign: "center" },
  aviso: { color: "#64748B", fontSize: 12, lineHeight: 18, marginTop: 20, textAlign: "center" },
});
