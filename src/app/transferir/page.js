"use client";

import styles from './transferir.module.css'
import { trasferir } from "../../utils/transferir";

export default function Transferir() {

    return (
        <main className={styles.mainContainer}>
            <h2 className={styles.title}>Fazer Transferência</h2>
            <form className={styles.form} action={trasferir}>
                <div className={styles.inputContainer}>
                    <label className={styles.label} htmlFor="destinatario">Destinatário:</label>
                    <input className={styles.input} type="text" id="destinatario" name="destinatario" required />
                </div>
                <div className={styles.inputContainer}>
                    <label className={styles.label} htmlFor="valor">Valor:</label>
                    <input className={styles.input} type="number" id="valor" name="valor" step="0.01" required />
                </div>
                <button className={styles.button} type="submit">Enviar</button>
            </form>
        </main>
    )
}