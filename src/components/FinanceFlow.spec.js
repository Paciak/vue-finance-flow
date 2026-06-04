import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest' // Dodałem vi
import BalanceDisplay from './BalanceDisplay.vue'
import AddTransaction from './AddTransaction.vue'
import HistoryList from './HistoryList.vue' // <--- TO JEST KLUCZOWY IMPORT

describe('FinanceFlow Tests', () => {
  // 1. Test sumowania
  it('BalanceDisplay poprawnie sumuje kwoty', () => {
    const wrapper = mount(BalanceDisplay, {
      props: { transactions: [{ amount: 100 }, { amount: -50 }] }
    })
    expect(wrapper.text()).toContain('50.00')
  })

  // 2. Test walidacji formularza
  it('AddTransaction blokuje wysyłkę z pustym tekstem', async () => {
    const wrapper = mount(AddTransaction)
    const spy = vi.spyOn(window, 'alert').mockImplementation(() => {})
    await wrapper.find('form').trigger('submit.prevent')
    expect(spy).toHaveBeenCalled()
  })

  // 3. Test mechanizmu usuwania
  it('HistoryList emituje zdarzenie delete', async () => {
    const wrapper = mount(HistoryList, {
      props: { transactions: [{ id: 1, text: 'Test', amount: 10 }] }
    })
    const deleteBtn = wrapper.get('.delete-btn') 
    await deleteBtn.trigger('click')
    
    expect(wrapper.emitted()).toHaveProperty('delete')
    expect(wrapper.emitted('delete')[0]).toEqual([1])
  })
})
