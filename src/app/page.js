import styles from "./page.module.css";
import { PrismaClient } from "@prisma/client";
import {cookies} from "next/headers";
import {redirect} from "next/navigation";
import { Trasferencias } from "../components/Transferencias";
import {Painel} from "../components/Painel";

const prisma = new PrismaClient();

export default async function Home() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;

  if (!userId) {
    redirect("/login");
  }
  const usuario = await prisma.usuario.findUnique({
    where: {
      id: Number(userId)
    }
  })
  

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Banco X</h1>
        <img src="/assets/perfil.png" alt="Foto de perfil" />
      </header>
      <Painel usuario={usuario} />
      <Trasferencias id={Number(userId)} />
    </div>
  );
}
