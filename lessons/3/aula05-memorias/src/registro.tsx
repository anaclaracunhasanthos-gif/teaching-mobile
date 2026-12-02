import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { MEMORIAS, type Memoria } from "./dominio";
type Contexto = { memorias: Memoria[]; cadastrar: (titulo: string, resumo: string) => number };
const Context = createContext<Contexto | null>(null);
export function ProvedorMemorias({ children }: { children: ReactNode }) {
  const [memorias, setMemorias] = useState<Memoria[]>(() => [...MEMORIAS]);
  const proximoId = useRef(Math.max(0, ...MEMORIAS.map((m) => m.id)) + 1);
  const cadastrar = (titulo: string, resumo: string) => {
    const id = proximoId.current++;
    setMemorias((anteriores) => [...anteriores, { id, titulo, resumo, comunidade: "Registro didático", categoria: "Relato" }]);
    return id;
  };
  const valor = useMemo(() => ({ memorias, cadastrar }), [memorias]);
  return <Context.Provider value={valor}>{children}</Context.Provider>;
}
export function usarMemorias() {
  const contexto = useContext(Context);
  if (!contexto) throw new Error("ProvedorMemorias ausente");
  return contexto;
}
