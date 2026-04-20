"use client";
import styles from "./page.module.css";
import { logar } from "../../utils/logar";

export default  function LoginPage() {

  return (
    <div className={styles.container}>
      <div className={styles.loginBox}>
        <h1>Banco X</h1>
        <form className={styles.form} action={logar}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="password">Senha:</label>
            <input type="password" id="password" name="password" />
          </div>
          <button type="submit" className={styles.submitButton}>Entrar</button>
        </form>
      </div>
    </div>
  );
}
