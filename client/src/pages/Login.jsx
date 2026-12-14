import { ArrowRight, Mail } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordField from '../components/auth/PasswordField';
import Field from '../components/ui/Field';
import Spinner from '../components/ui/Spinner';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const EMAIL_RE = /^\S+@\S+\.\S+$/;

export default function Login() {
  const { login } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Email manzilini toʻgʻri kiriting';
    if (!form.password) next.password = 'Parolni kiriting';
    setErrors(next);
    if (Object.keys(next).length) return;

    setSubmitting(true);
    try {
      const user = await login(form);
      toast.success(`Xush kelibsiz, ${user.name.split(' ')[0]}!`);
    } catch (err) {
      toast.error(err.message);
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Xush kelibsiz 👋"
      subtitle="Hisobingizga kiring va moliyangizni nazorat qilishda davom eting."
      footer={
        <>
          Hisobingiz yoʻqmi?{' '}
          <Link to="/register" className="link">
            Roʻyxatdan oʻting
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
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
        <PasswordField
          label="Parol"
          name="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={form.password}
          onChange={onChange}
          error={errors.password}
        />
        <button type="submit" className="btn-primary group w-full" disabled={submitting}>
          {submitting ? <Spinner /> : null}
          Kirish
          {!submitting && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />}
        </button>
      </form>
    </AuthLayout>
  );
}
