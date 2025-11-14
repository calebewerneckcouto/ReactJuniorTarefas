import React, { useState } from 'react';
import { Filter, ChevronDown } from 'lucide-react';
import styles from './Filter.module.css';

const FilterButtons = ({ 
  currentFilter, 
  onFilterChange, 
  counts = {},
  showAdvanced = false 
}) => {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState('todas');
  const [dateFilter, setDateFilter] = useState('');

  const filters = [
    { key: 'todas', label: 'Todas', count: counts.total || 0 },
    { key: 'ativas', label: 'Ativas', count: counts.active || 0 },
    { key: 'concluídas', label: 'Concluídas', count: counts.completed || 0 }
  ];

  const handleClearFilters = () => {
    onFilterChange('todas');
    setPriorityFilter('todas');
    setDateFilter('');
  };

  const handleApplyAdvanced = () => {
    // Aqui você pode implementar a lógica para filtros avançados
    console.log('Filtros aplicados:', { priorityFilter, dateFilter });
  };

  return (
    <div className={styles.filterContainer}>
      <div className={styles.filterHeader}>
        <h3 className={styles.filterTitle}>
          <Filter size={18} className={styles.filterIcon} />
          Filtrar Tarefas
        </h3>
      </div>

      <div className={styles.filterGroup}>
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => onFilterChange(filter.key)}
            className={`${styles.filterButton} ${styles[filter.key]} ${
              currentFilter === filter.key ? styles.active : ''
            } ${currentFilter === filter.key ? styles.pulse : ''}`}
          >
            {filter.label}
            {filter.count > 0 && (
              <span className={styles.filterBadge}>
                {filter.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {showAdvanced && (
        <div className={styles.advancedFilters}>
          <div 
            className={styles.advancedHeader}
            onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
          >
            <ChevronDown 
              size={16} 
              className={`${styles.advancedIcon} ${
                showAdvancedFilters ? styles.expanded : ''
              }`} 
            />
            <span className={styles.advancedTitle}>Filtros Avançados</span>
          </div>

          {showAdvancedFilters && (
            <div className={styles.advancedContent}>
              <div className={styles.priorityFilter}>
                <label className={styles.priorityLabel}>Prioridade</label>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className={styles.prioritySelect}
                >
                  <option value="todas">Todas as prioridades</option>
                  <option value="alta">Alta prioridade</option>
                  <option value="média">Média prioridade</option>
                  <option value="baixa">Baixa prioridade</option>
                </select>
              </div>

              <div className={styles.dateFilter}>
                <label className={styles.priorityLabel}>Data de criação</label>
                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className={styles.dateInput}
                />
              </div>
            </div>
          )}

          {(showAdvancedFilters || priorityFilter !== 'todas' || dateFilter) && (
            <div className={styles.filterActions}>
              <button 
                onClick={handleClearFilters}
                className={styles.clearButton}
              >
                Limpar Filtros
              </button>
              <button 
                onClick={handleApplyAdvanced}
                className={styles.applyButton}
              >
                Aplicar
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterButtons;