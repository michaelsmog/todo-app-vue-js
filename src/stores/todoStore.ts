import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import type { Todo } from '../types/todo';

export const useTodoStore = defineStore('todo', () => {
  const todos = ref<Todo[]>([]);

  // Load from localStorage if available
  const loadTodos = () => {
    const saved = localStorage.getItem('todos');
    todos.value = saved ? JSON.parse(saved) : [];
  };

  const addTodo = (title: string) => {
    todos.value.push({ id: crypto.randomUUID(), title, completed: false });
  };

  const updateExistingTodo = (updated: Todo) => {
    const index = todos.value.findIndex(t => t.id === updated.id);
    if (index !== -1) todos.value[index] = updated;
  };

  const removeTodo = (id: string) => {
    todos.value = todos.value.filter(t => t.id !== id);
  };

  // Persist to localStorage whenever todos change
  watch(todos, (val) => {
    localStorage.setItem('todos', JSON.stringify(val));
  }, { deep: true });

  return { todos, loadTodos, addTodo, updateExistingTodo, removeTodo };
});
