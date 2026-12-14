import { useCallback, useEffect, useState } from 'react';

/**
 * Asinxron so'rov holatini boshqaradi.
 * Qayta yuklashda oldingi ma'lumot saqlanadi — skeleton faqat birinchi marta ko'rinadi.
 */
export function useAsync(fetcher, deps = []) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    fetcher()
      .then((data) => active && setState({ data, error: null, loading: false }))
      .catch((error) => active && setState((s) => ({ data: s.data, error, loading: false })));
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return {
    ...state,
    retry,
    isInitialLoading: state.loading && state.data === null,
  };
}
