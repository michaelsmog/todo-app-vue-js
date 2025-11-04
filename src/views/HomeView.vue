<template>
  <div class="todo-container">
    <h1>Todo List</h1>

    <!-- Add Todo -->
    <div class="input-group">
      <input
        type="text"
        v-model="newTodo"
        placeholder="Enter a new todo"
        @keyup.enter="addTodo"
      />
      <button @click="addTodo">Add</button>
    </div>

    <!-- Columns -->
    <div class="todo-columns">
      <!-- Left: Pending -->
      <section class="todo-section">
        <h2>Pending</h2>
        <ul>
          <TodoItem
            v-for="todo in paginatedPending"
            :key="todo.id"
            :todo="todo"
            @toggle="toggleTodo"
            @delete="deleteTodo"
          />
        </ul>

        <div class="pagination" v-if="totalPendingPages > 1">
          <button @click="prevPendingPage" :disabled="currentPendingPage === 1">Prev</button>
          <span>Page {{ currentPendingPage }} / {{ totalPendingPages }}</span>
          <button @click="nextPendingPage" :disabled="currentPendingPage === totalPendingPages">Next</button>
        </div>
      </section>

      <!-- Right: Completed -->
      <section class="todo-section">
        <h2>Completed</h2>
        <ul>
          <TodoItem
            v-for="todo in paginatedCompleted"
            :key="todo.id"
            :todo="todo"
            @toggle="toggleTodo"
            @delete="deleteTodo"
          />
        </ul>

        <div class="pagination" v-if="totalCompletedPages > 1">
          <button @click="prevCompletedPage" :disabled="currentCompletedPage === 1">Prev</button>
          <span>Page {{ currentCompletedPage }} / {{ totalCompletedPages }}</span>
          <button @click="nextCompletedPage" :disabled="currentCompletedPage === totalCompletedPages">Next</button>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useTodoStore } from '../stores/todoStore';
import TodoItem from '../components/TodoItem.vue';

const store = useTodoStore();
const newTodo = ref('');

// Pagination
const pageSize = 5;
const currentPendingPage = ref(1);
const currentCompletedPage = ref(1);

onMounted(() => store.loadTodos());

// Add Todo
const addTodo = () => {
  const title = newTodo.value.trim();
  if (!title) return;
  store.addTodo(title);
  newTodo.value = '';
  currentPendingPage.value = 1;
};

// Toggle Completion
const toggleTodo = (id: string) => {
  const todo = store.todos.find(t => t.id === id);
  if (todo) store.updateExistingTodo({ ...todo, completed: !todo.completed });
};

// Delete Todo
const deleteTodo = (id: string) => store.removeTodo(id);

// Computed todos
const pendingTodos = computed(() => store.todos.filter(t => !t.completed));
const completedTodos = computed(() => store.todos.filter(t => t.completed));

// Pending Pagination
const totalPendingPages = computed(() => Math.ceil(pendingTodos.value.length / pageSize));
const paginatedPending = computed(() => {
  const start = (currentPendingPage.value - 1) * pageSize;
  return pendingTodos.value.slice(start, start + pageSize);
});
const nextPendingPage = () => { if (currentPendingPage.value < totalPendingPages.value) currentPendingPage.value++; };
const prevPendingPage = () => { if (currentPendingPage.value > 1) currentPendingPage.value--; };

// Completed Pagination
const totalCompletedPages = computed(() => Math.ceil(completedTodos.value.length / pageSize));
const paginatedCompleted = computed(() => {
  const start = (currentCompletedPage.value - 1) * pageSize;
  return completedTodos.value.slice(start, start + pageSize);
});
const nextCompletedPage = () => { if (currentCompletedPage.value < totalCompletedPages.value) currentCompletedPage.value++; };
const prevCompletedPage = () => { if (currentCompletedPage.value > 1) currentCompletedPage.value--; };
</script>

<style scoped>
.todo-container {
  max-width: 900px;
  margin: 2rem auto;
  padding: 1.5rem;
  background: #fefefe;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  color: #333;
  font-family: 'Helvetica Neue', Arial, sans-serif;
}

h1 {
  text-align: center;
  margin-bottom: 1rem;
}

.input-group {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

input[type="text"] {
  flex: 1;
  padding: 0.6rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  background-color: #fefefe;
  color: #333;
}

input[type="text"]::placeholder {
  color: black;
}

button {
  padding: 0.55rem 1rem;
  background: #1890ff;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}

button:hover { background: #40a9ff; }

.todo-columns {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.todo-section {
  flex: 1;
  min-width: 300px;
}

.todo-section h2 {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  color: #555;
}

.pagination {
  margin-top: 0.5rem;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
}

.pagination button {
  padding: 0.3rem 0.6rem;
  font-size: 0.85rem;
}
</style>
