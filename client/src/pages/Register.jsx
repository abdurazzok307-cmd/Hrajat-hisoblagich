import { ArrowRight, Mail, User } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordField from '../components/auth/PasswordField';
import Field from '../components/ui/Field';
import Spinner from '../components/ui/Spinner';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const EMAIL_RE = /^\S+@\S+\.\S+$/;

function validate({ name, email, password, confirm }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Ism kamida 2 ta harfdan iborat boʻlsin';
  if (!EMAIL_RE.test(email.trim())) errors.email = 'Email manzilini toʻgʻri kiriting';
  if (password.length < 6) errors.password = 'Parol kamida 6 ta belgidan iborat boʻlsin';
  if (confirm !== password) errors.confirm = 'Parollar mos kelmadi';
  return errors;
}

function PasswordStrength({ password }) {
  if (!password) return null;
  const score = [password.length >= 8, /[A-Z]/.test(password) && /[a-z]/.test(password), /\d/.test(password), /[^A-Za-z0-9]/.test(password)].filter(Boolean).length;
  const levels = [
    { label: 'Juda zaif', color: 'bg-expense' },
    { label: 'Zaif', color: 'bg-expense' },
    { label: 'Oʻrtacha', color: 'bg-warning' },
    { label: 'Yaxshi', color: 'bg-income' },
    { label: 'Kuchli', color: 'bg-income' },
  ];
  const level = levels[score];

  return (
    <div className="mt-2 flex items-center gap-3" aria-live="polite">
      <div className="flex flex-1 gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= score ? level.color : 'bg-fg/10'}`} />
        ))}
      </div>
      <span className="text-xs text-muted">{level.label}</span>
    </div>
  );
}

export default function Register() {
  const { register } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitting(true);
    try {
      const { name, email, password } = form;
      const user = await register({ name: name.trim(), email: email.trim(), password });
      toast.success(`Hisob yaratildi. Xush kelibsiz, ${user.name.split(' ')[0]}!`);
    } catch (err) {
      if (err.fields) setErrors(err.fields);
      toast.error(err.message);
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Hisob yaratish"
      subtitle="Bir daqiqada roʻyxatdan oʻting — bu bepul."
      footer={
        <>
          Hisobingiz bormi?{' '}
          <Link to="/login" className="link">
            Kirish
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Field label="Ism" name="name" icon={User} autoComplete="name" placeholder="Ismingiz" value={form.name} onChange={onChange} error={errors.name} />
        <Field
          label="Email"
          name="email"
          type="email"
          icon={Mail}
          autoComplete="email"
          placeholder="siz@example.com"
          value={form.email}
          onChange={onChange}
          error={errors.email}
        />
        <div>
          <PasswordField
            label="Parol"
            name="password"
            autoComplete="new-password"
            placeholder="Kamida 6 ta belgi"
            value={form.password}
            onChange={onChange}
            error={errors.password}
          />
          <PasswordStrength password={form.password} />
        </div>
        <PasswordField
          label="Parolni tasdiqlang"
          name="confirm"
          autoComplete="new-password"
          placeholder="Parolni qayta kiriting"
          value={form.confirm}
          onChange={onChange}
          error={errors.confirm}
        />
        <button type="submit" className="btn-primary group w-full" disabled={submitting}>
          {submitting && <Spinner />}
          Roʻyxatdan oʻtish
          {!submitting && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
        </button>
      </form>
    </AuthLayout>
  );
}
