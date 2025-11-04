<template>
  <li class="todo-item">
    <input 
      type="checkbox" 
      :checked="todo.completed" 
      @change="$emit('toggle', todo.id)" 
    />
    <span :class="{ completed: todo.completed }">{{ todo.title }}</span>
    <button @click="$emit('delete', todo.id)">Delete</button>
  </li>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import type { PropType } from 'vue';
import type { Todo } from '../types/todo';

export default defineComponent({
  name: 'TodoItem',
  props: {
    todo: {
      type: Object as PropType<Todo>,
      required: true,
    }
  }
});
</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  background-color: #f5f5f5; /* light gray background */
  border-radius: 4px;
  margin-bottom: 0.25rem;
}

.todo-item:hover {
  background-color: #e0e0e0; /* subtle hover */
}

.completed {
  text-decoration: line-through;
  color: #999;
}

button {
  margin-left: auto;
  padding: 0.25rem 0.5rem;
  background: #ff4d4f;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background: #ff7875;
}
</style>
