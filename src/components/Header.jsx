import React from 'react';
import styles from './Header.module.css'; // ← COM 'styles from'

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Lista de Tarefas</h1>
      <p className={styles.subtitle}>Organize suas tarefas com eficiência</p>
    </header>
  );
}

export default Header;