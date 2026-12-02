import { useRef, useState } from "react";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { usarMemorias } from "../../src/registro";
export default function NovaMemoria() {
  const router = useRouter();
  const { cadastrar } = usarMemorias();
  const [titulo, setTitulo] = useState("");
  const [resumo, setResumo] = useState("");
  const [erro, setErro] = useState("");
  const enviando = useRef(false);
  function salvar() {
    if (enviando.current) return;
    const t = titulo.trim(), r = resumo.trim();
    if (t.length < 3) { setErro("O título precisa ter pelo menos 3 caracteres."); return; }
    if (r.length < 10) { setErro("A descrição precisa ter pelo menos 10 caracteres."); return; }
    enviando.current = true;
    setErro("");
    const id = cadastrar(t, r);
    router.replace({ pathname: "/memorias/[id]", params: { id: String(id) } });
  }
  return <SafeAreaView style={s.tela}><ScrollView contentContainerStyle={s.conteudo} keyboardShouldPersistTaps="handled">
    <Text style={s.titulo}>Nova memória fictícia</Text>
    <Text style={s.rotulo}>Título</Text>
    <TextInput accessibilityLabel="Título" style={s.campo} value={titulo} onChangeText={setTitulo} placeholder="Digite um título" maxLength={120}/>
    <Text style={s.rotulo}>Descrição</Text>
    <TextInput accessibilityLabel="Descrição" style={[s.campo,s.multilinha]} multiline value={resumo} onChangeText={setResumo} placeholder="Escreva pelo menos 10 caracteres" maxLength={1000}/>
    {!!erro && <Text accessibilityRole="alert" style={s.erro}>{erro}</Text>}
    <Pressable accessibilityRole="button" onPress={salvar} style={s.botao}><Text style={s.botaoTexto}>Salvar memória</Text></Pressable>
    <Pressable accessibilityRole="button" onPress={() => router.replace("/")} style={s.secundario}><Text style={s.voltar}>Cancelar e voltar à lista</Text></Pressable>
  </ScrollView></SafeAreaView>;
}
const s=StyleSheet.create({tela:{flex:1,backgroundColor:"#F8FAFC"},conteudo:{padding:24,gap:12},titulo:{fontSize:26,fontWeight:"800",color:"#166534"},rotulo:{fontSize:16,fontWeight:"700",color:"#334155"},campo:{borderWidth:1,borderColor:"#64748B",borderRadius:8,padding:12,backgroundColor:"#FFF",fontSize:16},multilinha:{minHeight:120,textAlignVertical:"top"},erro:{color:"#B91C1C",fontSize:15},botao:{backgroundColor:"#166534",padding:16,borderRadius:10,minHeight:48},botaoTexto:{color:"#FFF",fontWeight:"700",textAlign:"center"},secundario:{padding:12},voltar:{color:"#166534",textAlign:"center",fontWeight:"700"}});
