import { ArrowDownLeft, ArrowUpRight, CalendarDays, Check } from 'lucide-react';
import { useRef, useState } from 'react';
import { transactionsApi } from '../../api/transactions';
import { CATEGORIES } from '../../constants/categories';
import { useToast } from '../../context/ToastContext';
import { formatNumber, toISODate } from '../../lib/format';
import Field from '../ui/Field';
import Modal from '../ui/Modal';
import SegmentedControl from '../ui/SegmentedControl';
import Spinner from '../ui/Spinner';

const NOTE_MAX = 200;
const MAX_AMOUNT = 1e13;

const TYPE_OPTIONS = [
  { value: 'expense', label: 'Xarajat', icon: ArrowUpRight, iconClass: 'text-expense-fg' },
  { value: 'income', label: 'Daromad', icon: ArrowDownLeft, iconClass: 'text-income-fg' },
];

const initialValues = (tx) =>
  tx
    ? { type: tx.type, amount: String(tx.amount), category: tx.category, date: tx.date.slice(0, 10), note: tx.note ?? '' }
    : { type: 'expense', amount: '', category: 'food', date: toISODate(), note: '' };

function validate(values) {
  const errors = {};
  const amount = Number(values.amount);
  if (!values.amount || amount <= 0) errors.amount = 'Summani kiriting (0 dan katta)';
  else if (amount > MAX_AMOUNT) errors.amount = 'Summa juda katta';
  if (!values.date) errors.date = 'Sanani tanlang';
  if (values.note.length > NOTE_MAX) errors.note = `Izoh ${NOTE_MAX} ta belgidan oshmasin`;
  return errors;
}

function FormBody({ transaction, onClose, onSaved }) {
  const toast = useToast();
  const amountRef = useRef(null);
  const [values, setValues] = useState(() => initialValues(transaction));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const isEdit = Boolean(transaction);

  const set = (field) => (value) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      if (nextErrors.amount) amountRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const payload = { ...values, amount: Number(values.amount), note: values.note.trim() };
      const saved = isEdit
        ? await transactionsApi.update(transaction.id, payload)
        : await transactionsApi.create(payload);
      toast.success(isEdit ? 'Oʻzgarishlar saqlandi' : `${values.type === 'income' ? 'Daromad' : 'Xarajat'} qoʻshildi`);
      onSaved(saved);
      onClose();
    } catch (err) {
      if (err.fields) setErrors(err.fields);
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <SegmentedControl label="Yozuv turi" options={TYPE_OPTIONS} value={values.type} onChange={set('type')} />

      <Field
        ref={amountRef}
        label="Summa"
        inputMode="numeric"
        autoComplete="off"
        placeholder="0"
        value={values.amount ? formatNumber(values.amount) : ''}
        onChange={(e) => set('amount')(e.target.value.replace(/\D/g, '').slice(0, 14))}
        error={errors.amount}
        inputClassName="h-14 font-display text-2xl font-semibold tabular sm:text-2xl"
        trailing={<span className="pr-4 text-sm font-medium text-muted">soʻm</span>}
        data-autofocus
      />

      <fieldset>
        <legend className="label">Kategoriya</legend>
        <div className="grid grid-cols-2 gap-2 xs:grid-cols-3 sm:grid-cols-5">
          {CATEGORIES.map((cat) => {
            const checked = values.category === cat.id;
            const Icon = cat.icon;
            return (
              <label
                key={cat.id}
                className={`group relative flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-[1.5px] px-2 py-3 text-center text-xs font-semibold transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-2 ${
                  checked
                    ? 'border-transparent bg-fg/[0.04] text-fg shadow-card'
                    : 'border-fg/10 text-muted hover:-translate-y-0.5 hover:border-fg/20 hover:text-fg'
                }`}
                style={checked ? { borderColor: `rgb(var(${cat.colorVar}))` } : undefined}
              >
                <input
                  type="radio"
                  name="category"
                  value={cat.id}
                  checked={checked}
                  onChange={() => set('category')(cat.id)}
                  className="sr-only"
                />
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110"
                  style={{ backgroundColor: `rgb(var(${cat.colorVar}) / 0.15)`, color: `rgb(var(${cat.colorVar}))` }}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                {cat.label}
                {checked && (
                  <Check
                    className="absolute right-1.5 top-1.5 h-3.5 w-3.5"
                    style={{ color: `rgb(var(${cat.colorVar}))` }}
                    aria-hidden="true"
                  />
                )}
              </label>
            );
          })}
        </div>
      </fieldset>

      <Field
        label="Sana"
        type="date"
        icon={CalendarDays}
        value={values.date}
        max="2100-12-31"
        onChange={(e) => set('date')(e.target.value)}
        error={errors.date}
      />

      <Field
        as="textarea"
        label="Izoh (ixtiyoriy)"
        rows={2}
        maxLength={NOTE_MAX}
        placeholder="Masalan: Korzinka, oylik maosh..."
        value={values.note}
        onChange={(e) => set('note')(e.target.value)}
        error={errors.note}
        hint={`${values.note.length}/${NOTE_MAX}`}
        inputClassName="resize-none py-3"
      />

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <button type="button" onClick={onClose} className="btn-ghost" disabled={submitting}>
          Bekor qilish
        </button>
        <button type="submit" className="btn-primary sm:min-w-[10rem]" disabled={submitting}>
          {submitting && <Spinner />}
          {isEdit ? 'Saqlash' : 'Qoʻshish'}
        </button>
      </div>
    </form>
  );
}

export default function TransactionForm({ open, onClose, transaction, onSaved }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={transaction ? 'Yozuvni tahrirlash' : 'Yangi yozuv'}
      description={transaction ? 'Maʼlumotlarni oʻzgartiring va saqlang' : 'Daromad yoki xarajat qoʻshing'}
    >
      {/* key — har ochilishda forma toza holatdan boshlanadi */}
      <FormBody key={transaction?.id ?? 'new'} transaction={transaction} onClose={onClose} onSaved={onSaved} />
    </Modal>
  );
}
