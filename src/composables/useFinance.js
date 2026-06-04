// src/composables/useFinance.js
import { ref, computed, watch, onMounted } from 'vue'

export function useFinance() {
  const transactions = ref([])

  // Ładowanie przy starcie
  onMounted(() => {
    const saved = localStorage.getItem('data')
    if (saved) transactions.value = JSON.parse(saved)
  })

  // Automatyczny zapis przy każdej zmianie
  watch(transactions, (val) => {
    localStorage.setItem('data', JSON.stringify(val))
  }, { deep: true })

  // Logika obliczeń (to daje punkty za "reaktywność")
  const income = computed(() => transactions.value.filter(t => t.amount > 0).reduce((a, b) => a + b.amount, 0))
  const expense = computed(() => Math.abs(transactions.value.filter(t => t.amount < 0).reduce((a, b) => a + b.amount, 0)))
  const balance = computed(() => income.value - expense.value)

  const addTransaction = (t) => transactions.value.push({ ...t, id: Date.now() })
  const deleteTransaction = (id) => transactions.value = transactions.value.filter(t => t.id !== id)

  return { transactions, income, expense, balance, addTransaction, deleteTransaction }
}