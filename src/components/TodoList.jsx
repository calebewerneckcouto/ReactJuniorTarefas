import React from 'react';
import TodoItem from './TodoItem';
import styles from './TodoList.module.css';

const TodoList = ({ todos, onToggle, onDelete, onEdit, filter = 'todas', onClearFilter }) => {
  if (todos.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyStateIcon}>📝</div>
        <h3 className={styles.emptyStateTitle}>
          {filter === 'todas' ? 'Nenhuma tarefa encontrada' : 
           filter === 'ativas' ? 'Nenhuma tarefa pendente' : 
           'Nenhuma tarefa concluída'}
        </h3>
        <p className={styles.emptyStateDescription}>
          {filter === 'todas' ? 'Adicione sua primeira tarefa para começar!' : 
           filter === 'ativas' ? 'Todas as tarefas estão concluídas!' : 
           'Complete algumas tarefas para vê-las aqui.'}
        </p>
      </div>
    );
  }

  return (
    <div className={styles.todoList}>
      {filter !== 'todas' && (
        <div className={styles.filterInfo}>
          <span className={styles.filterText}>
            Mostrando {filter === 'ativas' ? 'tarefas pendentes' : 'tarefas concluídas'} 
            ({todos.length} {todos.length === 1 ? 'item' : 'itens'})
          </span>
          {onClearFilter && (
            <button onClick={onClearFilter} className={styles.clearFilter}>
              Mostrar todas
            </button>
          )}
        </div>
      )}
      
      <div className={styles.todoCount}>
        <span>Total: <span className={styles.countNumber}>{todos.length}</span> tarefas</span>
      </div>

      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default TodoList;