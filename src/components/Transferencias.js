import styles from "./transferencias.module.css";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function Trasferencias(userId) {
  const id = userId.id;
  const transacoes = await prisma.transacao.findMany({
    where: {
      OR: [
        { conta_origem_id: id },
        { conta_destino_id: id }
      ]
    },
    orderBy: { data_transacao: 'desc' }
  });
  console.log(transacoes);

  return (
    <section className={styles.section}>
      <h3>Transações recentes</h3>
      <ul>
        {
          transacoes.map((transacao) => (
            <li key={transacao.id}>
              <p style={transacao.conta_destino_id === id ? { color: 'green' } : { color: 'red' }}>
                {transacao.conta_destino_id === id ? "Recebido" : `Enviado € ${transacao.valor.toFixed(2)}`}
              </p>
            </li>
          )
          )
        }

      </ul>
      <button>Ver mais</button>
    </section>
  )
}