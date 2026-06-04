<template>
  <div class="history-section">
    <h3>Historia transakcji</h3>
    <ul>
      <li v-for="t in transactions" :key="t.id" :class="t.amount < 0 ? 'minus' : 'plus'">
        <span class="text">{{ t.text }}</span>
        <span class="amount">{{ t.amount > 0 ? '+' : '' }}{{ t.amount }} zł</span>
        <button @click="$emit('delete', t.id)" class="delete-btn">✕</button>
      </li>
    </ul>
  </div>
</template>

<script setup>
// Dodajemy definicję props, żeby komponent wiedział, co to "transactions"
defineProps({
  transactions: {
    type: Array,
    required: true
  }
});

// Definiujemy zdarzenia (dzięki temu "delete" będzie działać)
defineEmits(['delete']);
</script>

<style scoped>
.history-section { margin-top: 20px; }
ul { list-style: none; padding: 0; }
li { 
  background: #fff; padding: 12px; margin-bottom: 8px; border-radius: 8px; 
  display: flex; justify-content: space-between; align-items: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05); border-left: 4px solid #ddd;
}
.plus { border-left-color: #10b981; }
.minus { border-left-color: #ef4444; }
.delete-btn { background: none; border: none; color: #94a3b8; cursor: pointer; font-weight: bold; }
.delete-btn:hover { color: #ef4444; }
</style>