import { useEffect, useState } from 'react';
import { fetchCharacters } from '../api/hp';
import type { Character } from '../types/hp';

export function useCharacters() {
  const [data, setData] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchCharacters()
      .then((arr) => !cancelled && setData(arr))
      .catch((e) => !cancelled && setError(e?.message ?? 'Unknown error'))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error };
}
