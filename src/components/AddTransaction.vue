<template>
  <form @submit.prevent="onSubmit" class="transaction-form">
    <input type="text" v-model="text" placeholder="Np. Obiad" required />
    <input type="number" v-model.number="amount" placeholder="Kwota (zł)" required />
    <select v-model="type">
      <option value="income">Przychód</option>
      <option value="expense">Wydatek</option>
    </select>
    <button type="submit">Dodaj transakcję</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['add-transaction'])

const text = ref('')
const amount = ref(0)
const type = ref('expense')

const onSubmit = () => {
  // Walidacja: nie wysyłaj jeśli tekst jest pusty lub kwota <= 0
  if (text.value.trim() === '' || amount.value <= 0) {
    alert('Proszę wpisać nazwę i kwotę większą niż 0');
    return;
  }
  
  // Wysyłamy dane
  emit('add-transaction', { 
    text: text.value, 
    amount: type.value === 'expense' ? -amount.value : amount.value 
  })
  
  // Resetujemy formularz
  text.value = ''
  amount.value = 0
}
</script>

<style scoped>
.transaction-form { 
  display: flex; 
  flex-direction: column; 
  gap: 10px; 
  margin-top: 20px; 
  background: #f9fafb;
  padding: 15px;
  border-radius: 12px;
}
input, select { padding: 10px; border: 1px solid #d1d5db; border-radius: 8px; }
button { 
  width: 100%; 
  padding: 10px; 
  background: #4f46e5; 
  color: white; 
  border: none; 
  border-radius: 8px; 
  cursor: pointer; 
  font-weight: bold;
}
button:hover { background: #4338ca; }
</style>