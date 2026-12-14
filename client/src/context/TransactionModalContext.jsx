import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import TransactionForm from '../components/transactions/TransactionForm';

const TransactionModalContext = createContext(null);

/**
 * Qo'shish/tahrirlash modalini butun ilova bo'ylab ochish imkonini beradi.
 * `version` — har saqlashda oshadi; sahifalar shunga qarab ma'lumotni qayta yuklaydi.
 */
export function TransactionModalProvider({ children }) {
  const [state, setState] = useState({ open: false, transaction: null });
  const [version, setVersion] = useState(0);

  const openCreate = useCallback(() => setState({ open: true, transaction: null }), []);
  const openEdit = useCallback((transaction) => setState({ open: true, transaction }), []);
  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  const invalidate = useCallback(() => setVersion((v) => v + 1), []);

  const value = useMemo(
    () => ({ openCreate, openEdit, version, invalidate }),
    [openCreate, openEdit, version, invalidate],
  );

  return (
    <TransactionModalContext.Provider value={value}>
      {children}
      <TransactionForm open={state.open} transaction={state.transaction} onClose={close} onSaved={invalidate} />
    </TransactionModalContext.Provider>
  );
}

export function useTransactionModal() {
  const ctx = useContext(TransactionModalContext);
  if (!ctx) throw new Error('useTransactionModal TransactionModalProvider ichida ishlatilishi kerak');
  return ctx;
}
