<template>
  <div class="balance">
    <h3>Twoje Saldo</h3>
    <p :class="total >= 0 ? 'positive' : 'negative'">
      {{ total ? total.toFixed(2) : '0.00' }} zł
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ 
  transactions: {
    type: Array,
    default: () => [] // Zapewnia, że jeśli nie ma danych, to będzie pusta tablica
  }
})

const total = computed(() => {
  // Sprawdzamy czy transactions istnieje i sumujemy
  if (!props.transactions) return 0
  return props.transactions.reduce((acc, t) => acc + (t.amount || 0), 0)
})
</script>

<style scoped>
.balance { text-align: center; margin: 20px 0; }
.positive { color: #10b981; font-size: 1.5rem; font-weight: bold; }
.negative { color: #ef4444; font-size: 1.5rem; font-weight: bold; }
</style>