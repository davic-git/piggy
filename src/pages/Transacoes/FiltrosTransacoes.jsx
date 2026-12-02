import { useId, useState } from "react";
import { IconeBuscar, IconeFiltrar } from '../../components/icons/Icones'
import { TIPOS } from "./calculos";
import styles from "./FiltrosTransacoes.module.css";
export default function FiltrosTransacoes({
  busca,
  setBusca,
  dias,
  setDias,
  categoria,
  setCategoria,
  tipo,
  setTipo,
  categorias,
}) {
  const [abertos, setAbertos] = useState(false);
  const id = useId();
  const quantidade =
    Number(dias !== 0) +
    Number(categoria !== "todas") +
    Number(tipo !== "todos");
  function limpar() {
    setDias(0);
    setCategoria("todas");
    setTipo("todos");
  }
  return (
    <div className={styles.filtros}>
      <label className={styles.busca}>
        <IconeBuscar size={18} aria-hidden="true" />
        <input
          aria-label="Buscar transações por descrição, valor ou categoria"
          placeholder="Buscar transações"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </label>
      <button
        type="button"
        className={styles.abrirFiltros}
        aria-expanded={abertos}
        aria-controls={id}
        onClick={() => setAbertos((v) => !v)}
      >
        <IconeFiltrar size={16} aria-hidden="true" />
        <span>Filtros{quantidade > 0 ? ` · ${quantidade}` : ""}</span>
      </button>
      <div
        id={id}
        className={`${styles.opcoes} ${abertos ? styles.abertas : ""}`}
      >
        <label className={styles.select}>
          Período
          <select
            value={dias}
            onChange={(e) => setDias(Number(e.target.value))}
            aria-label="Período"
          >
            <option value={7}>Últimos 7 dias</option>
            <option value={14}>Últimos 14 dias</option>
            <option value={30}>Últimos 30 dias</option>
            <option value={90}>Últimos 90 dias</option>
            <option value={0}>Todos</option>
            {![0, 7, 14, 30, 90].includes(dias) && (
              <option value={dias}>Últimos {dias} dias</option>
            )}
          </select>
        </label>
        <label className={styles.select}>
          Categorias
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="todas">Todas</option>
            {categorias.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className={styles.select}>
          Tipo
          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="todos">Todos</option>
            {Object.entries(TIPOS).map(([id, n]) => (
              <option key={id} value={id}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <button type="button" className={styles.limpar} onClick={limpar}>
          Limpar filtros
        </button>
      </div>
    </div>
  );
}
