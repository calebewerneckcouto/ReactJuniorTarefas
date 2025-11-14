import React, { useState } from 'react';
import { Trash2, Edit2, Check, X } from 'lucide-react';
import Button from './ui/Button';
import styles from './TodoItem.module.css';

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const getPriorityClass = (priority) => {
    const classes = {
      'alta': styles.priorityHigh,
      'média': styles.priorityMedium,
      'baixa': styles.priorityLow
    };
    return classes[priority] || '';
  };

  const getTodoItemClass = () => {
    let classNames = styles.todoItem;
    if (todo.completed) classNames += ` ${styles.completed}`;
    if (todo.priority === 'alta') classNames += ` ${styles.highPriority}`;
    if (todo.priority === 'média') classNames += ` ${styles.mediumPriority}`;
    if (todo.priority === 'baixa') classNames += ` ${styles.lowPriority}`;
    if (isEditing) classNames += ` ${styles.editMode}`;
    return classNames;
  };

  return (
    <div className={getTodoItemClass()}>
      {isEditing ? (
        <>
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            placeholder="Editar tarefa"
            className={styles.editInput}
          />
          <div className={styles.editActions}>
            <Button onClick={handleSave} variant="success" size="small">
              <Check size={16} />
            </Button>
            <Button onClick={handleCancel} variant="danger" size="small">
              <X size={16} />
            </Button>
          </div>
        </>
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className={styles.todoCheckbox}
          />
          <span className={`${styles.todoText} ${todo.completed ? styles.completed : ''}`}>
            {todo.text}
          </span>
          <span className={`${styles.todoPriority} ${getPriorityClass(todo.priority)}`}>
            {todo.priority}
          </span>
          <div className={styles.todoActions}>
            <Button
              onClick={() => setIsEditing(true)}
              variant="secondary"
              size="small"
              className={styles.actionButton}
            >
              <Edit2 size={16} />
            </Button>
            <Button
              onClick={() => onDelete(todo.id)}
              variant="danger"
              size="small"
              className={styles.actionButton}
            >
              <Trash2 size={16} />
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default TodoItem;