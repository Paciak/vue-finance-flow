<template>
  <div class="app-wrapper">
    <h1>FinanceFlow</h1>
    
    <BalanceDisplay :transactions="transactions" />
    <HistoryList :transactions="transactions" @delete="handleDelete" />
    <AddTransaction @add-transaction="handleTransaction" />
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import AddTransaction from './components/AddTransaction.vue'
import BalanceDisplay from './components/BalanceDisplay.vue'
import HistoryList from './components/HistoryList.vue'

// Główna lista transakcji
const transactions = ref([])

// Ładowanie danych z pamięci przeglądarki przy starcie
onMounted(() => {
  const saved = localStorage.getItem('transactions')
  if (saved) {
    try {
      transactions.value = JSON.parse(saved)
    } catch (e) {
      console.error("Błąd podczas wczytywania danych", e)
    }
  }
})

// Automatyczne zapisywanie w pamięci przy każdej zmianie
watch(transactions, (newVal) => {
  localStorage.setItem('transactions', JSON.stringify(newVal))
}, { deep: true })

const handleTransaction = (newTransaction) => {
  transactions.value.push({ ...newTransaction, id: Date.now() })
}

const handleDelete = (id) => {
  transactions.value = transactions.value.filter(t => t.id !== id)
}
</script>

<style>
* { box-sizing: border-box; }
body { 
  background-color: #f0f2f5; 
  font-family: 'Inter', -apple-system, sans-serif; 
  margin: 0;
  display: flex;
  justify-content: center;
  min-height: 100vh;
}

.app-wrapper { 
  width: 100%; 
  max-width: 450px; 
  margin-top: 50px;
  background: white;
  padding: 30px;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
}

h1 { color: #1e293b; font-size: 1.5rem; text-align: center; margin-bottom: 20px; }
</style>