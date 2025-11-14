import React from 'react';
import styles from './Statistics.module.css';

function Statistics({ total, completed, active }) {
  return (
    <div className={styles.statsContainer}>
      <div className={styles.statCard}>
        <span className={styles.statNumber} style={{color: '#3b82f6'}}>{total}</span>
        <span className={styles.statLabel}>Total</span>
      </div>
      <div className={styles.statCard}>
        <span className={styles.statNumber} style={{color: '#10b981'}}>{completed}</span>
        <span className={styles.statLabel}>Concluídas</span>
      </div>
      <div className={styles.statCard}>
        <span className={styles.statNumber} style={{color: '#f59e0b'}}>{active}</span>
        <span className={styles.statLabel}>Pendentes</span>
      </div>
    </div>
  );
}

export default Statistics;