import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { revealProps, stagger } from '../../lib/motion';
import CategoryChart from './CategoryChart';
import MonthlyChart from './MonthlyChart';

/** Recharts og'ir — shu komponent alohida bo'lakda (lazy) yuklanadi */
export default function DashboardCharts({ stats }) {
  const { isDark } = useTheme();
  const palette = isDark
    ? { surface: '#111C20', muted: '#94A3A8', grid: 'rgba(230,241,239,0.08)' }
    : { surface: '#FFFFFF', muted: '#52625F', grid: 'rgba(15,31,28,0.08)' };

  return (
    <motion.div {...revealProps} variants={stagger()} data-tour="charts" className="grid gap-4 sm:gap-6 lg:grid-cols-5">
      <CategoryChart data={stats.byCategory} surfaceColor={palette.surface} />
      <MonthlyChart data={stats.monthly} mutedColor={palette.muted} gridColor={palette.grid} />
    </motion.div>
  );
}
