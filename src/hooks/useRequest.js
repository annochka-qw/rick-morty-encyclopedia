import { useEffect, useState } from 'react';

/**
 * Runs `load` (a memoised function returning a promise) and tracks its state.
 * A new `load` identity or a retry starts a new request; stale responses are ignored.
 */
export function useRequest(load) {
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState({ load: null, attempt: -1, data: null, error: null });

  useEffect(() => {
    let cancelled = false;

    load().then(
      (data) => {
        if (!cancelled) setState({ load, attempt, data, error: null });
      },
      (error) => {
        if (!cancelled) setState({ load, attempt, data: null, error });
      },
    );

    return () => {
      cancelled = true;
    };
  }, [load, attempt]);

  const loading = state.load !== load || state.attempt !== attempt;

  return {
    loading,
    data: loading ? null : state.data,
    error: loading ? null : state.error,
    retry: () => setAttempt((n) => n + 1),
  };
}
