import React from 'react';
import { Plus } from 'lucide-react';
import Button from './ui/Button';
import styles from './AddTodoForm.module.css';

function AddTodoForm({ 
  inputText, 
  onInputChange, 
  priority, 
  onPriorityChange, 
  onAddTodo,
  filter, 
  onFilterChange 
}) {
  const isFormValid = inputText.trim().length > 0;

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <h2 className={styles.formTitle}>
          <Plus size={24} />
          Nova Tarefa
        </h2>
        <p className={styles.formSubtitle}>
          Adicione uma nova tarefa à sua lista
        </p>
      </div>

      <div className={styles.formContent}>
        <div className={styles.inputRow}>
          <div className={styles.inputGroup}>
            <input
              type="text"
              value={inputText}
              onChange={onInputChange}
              placeholder="Digite o nome da tarefa..."
              className={`${styles.input} ${!isFormValid && inputText ? styles.error : ''}`}
              onKeyPress={(e) => e.key === 'Enter' && isFormValid && onAddTodo()}
            />
            {!isFormValid && inputText && (
              <div className={styles.errorMessage}>
                A tarefa não pode estar vazia
              </div>
            )}
          </div>

          <div className={styles.inputGroup}>
            <select
              value={priority}
              onChange={onPriorityChange}
              className={styles.select}
            >
              <option value="baixa">📗 Baixa Prioridade</option>
              <option value="média">📒 Média Prioridade</option>
              <option value="alta">📕 Alta Prioridade</option>
            </select>
          </div>

          <Button
            onClick={onAddTodo}
            variant="primary"
            disabled={!isFormValid}
            className={styles.addButton}
          >
            <Plus size={20} />
            Adicionar
          </Button>
        </div>

        <div className={styles.filterSection}>
          <span className={styles.filterLabel}>Filtrar por:</span>
          <div className={styles.filterGroup}>
            {['todas', 'ativas', 'concluídas'].map((filtro) => (
              <button
                key={filtro}
                onClick={() => onFilterChange(filtro)}
                className={`${styles.filterButton} ${filter === filtro ? styles.active : ''}`}
              >
                {filtro.charAt(0).toUpperCase() + filtro.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddTodoForm;