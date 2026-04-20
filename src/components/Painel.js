"use client";
import styles from "./painel.module.css";
import {logout} from "../utils/logout";

export function Painel(props) {
    return (

        <main className={styles.main}>
            <h2>Bem-vindo, {props.usuario.nome}!</h2>
            <p>Saldo atual: € {props.usuario.saldo.toFixed(2)} </p> <span className={styles.ocultar}>👁️</span>
            <button>Fazer transferência</button>
            <button onClick={logout}>Logout</button>
        </main>
    )
}