import React from 'react';
import { Check, BookOpen, Code, Zap } from 'lucide-react';
import styles from './EducationalFooter.module.css';

const EducationalFooter = () => (
  <div className={styles.footer}>
    <h3 className={styles.title}>
      <BookOpen size={20} />
      Estrutura de Componentes
    </h3>
    
    <div className={styles.grid}>
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>
          <Code size={16} />
          Componentes UI:
        </h4>
        <ul className={styles.list}>
          <li className={styles.listItem}>
            <Check size={16} className={styles.checkmark} />
            Input - Input customizado
          </li>
          <li className={styles.listItem}>
            <Check size={16} className={styles.checkmark} />
            Button - Botão reutilizável
          </li>
          <li className={styles.listItem}>
            <Check size={16} className={styles.checkmark} />
            PrioritySelect - Seletor de prioridade
          </li>
        </ul>
      </div>
      
      <div className={styles.section}>
        <h4 className={styles.sectionTitle}>
          <Zap size={16} />
          Componentes de Funcionalidade:
        </h4>
        <ul className={styles.list}>
          <li className={styles.listItem}>
            <Check size={16} className={styles.checkmark} />
            Header - Cabeçalho
          </li>
          <li className={styles.listItem}>
            <Check size={16} className={styles.checkmark} />
            Statistics - Estatísticas
          </li>
          <li className={styles.listItem}>
            <Check size={16} className={styles.checkmark} />
            FilterButtons - Filtros
          </li>
          <li className={styles.listItem}>
            <Check size={16} className={styles.checkmark} />
            AddTodoForm - Formulário
          </li>
          <li className={styles.listItem}>
            <Check size={16} className={styles.checkmark} />
            TodoItem - Item individual
          </li>
          <li className={styles.listItem}>
            <Check size={16} className={styles.checkmark} />
            TodoList - Lista completa
          </li>
        </ul>
      </div>
    </div>
    
    <div className={styles.concepts}>
      <h4 className={styles.conceptsTitle}>
        💡 Conceitos React:
      </h4>
      <div className={styles.conceptsList}>
        <span className={styles.concept}>useState</span>
        <span className={styles.concept}>useEffect</span>
        <span className={styles.concept}>Props</span>
        <span className={styles.concept}>Events</span>
        <span className={styles.concept}>Conditional Rendering</span>
        <span className={styles.concept}>Lists & Keys</span>
        <span className={styles.concept}>Controlled Components</span>
        <span className={styles.concept}>Component Composition</span>
      </div>
    </div>
  </div>
);

export default EducationalFooter;