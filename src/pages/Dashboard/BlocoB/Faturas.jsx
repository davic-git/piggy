import Card from "../../../components/ui/Card";
import BarraProgresso from "../../../components/ui/BarraProgresso";
import Valor from "../../../components/ui/Valor";

import { faturas } from "../../../data/dashboard";
import {
  calcularPercentual,
  calcularDisponivel,
  calcularComprometido,
} from "../calculos";

import styles from "./Faturas.module.css";

function formatarData(data) {
  const dia = data.getDate();
  const mes = data.toLocaleDateString("pt-BR", {
    month: "short",
  });

  return `${dia} ${mes}`;
}

export default function Faturas({ className }) {
  return (
    <Card
      titulo="Faturas"
      lateral={`${faturas.length} cartões`}
      rodapeInfo="Uso do limite"
      link={{ to: "/invoices", texto: "Ver faturas" }}
      className={className}
    >
      <div className={styles.lista}>
        {faturas.map((fatura) => {
          const comprometido = calcularComprometido(fatura);

          const percentual = calcularPercentual(comprometido, fatura.limite);

          const disponivel = calcularDisponivel(fatura.limite, comprometido);

          const fechada = fatura.status === "fechada";

          return (
            <article key={fatura.id} className={styles.fatura}>
              <div className={styles.header}>
                <span className={styles.nome}>{fatura.nome}</span>

                <span className={styles.status}>
                  {fechada
                    ? `Fechada · vence ${formatarData(fatura.vencimento)}`
                    : `Aberta · fecha ${formatarData(fatura.fechamento)}`}
                </span>
              </div>

              <div className={styles.valor}>
                <Valor centavos={fatura.valor} />
              </div>

              <BarraProgresso
                valor={comprometido}
                maximo={fatura.limite}
                estado={percentual > 100 ? 'acima' : 'normal'}
              />

              <p className={styles.detalhe}>
                {Math.round(percentual)}% do limite de{" "}
                <Valor centavos={fatura.limite} />
                {fechada
                  ? " comprometido"
                  : ` · vence ${formatarData(fatura.vencimento)}`}
              </p>

              {fechada && (
                <p className={styles.detalhe}>
                  <Valor centavos={disponivel} /> disponível
                  {fatura.parcelasFuturas > 0 && (
                    <>
                      {" · inclui "}
                      <Valor centavos={fatura.parcelasFuturas} />
                      {" em parcelas futuras"}
                    </>
                  )}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </Card>
  );
}