import { useMemo, useState } from 'react';
import { parseISO } from 'date-fns';
import DateRangeForm from './components/DateRangeForm';
import HousesChart, { type ChartPoint } from './components/HousesChart';
import { useCharacters } from './hooks/useCharacters';
import { parseHpDob } from './utils/parseDob';
import type { Character, House } from './types/hp';

const HOUSES = ['Gryffindor', 'Slytherin', 'Hufflepuff', 'Ravenclaw'] as const;
type KnownHouse = typeof HOUSES[number];


const HOUSE_RU: Record<KnownHouse, string> = {
  Gryffindor: 'Гриффиндор',
  Slytherin:  'Слизерин',
  Hufflepuff: 'Пуффендуй',
  Ravenclaw:  'Когтевран',
};

function isKnownHouse(h: House): h is KnownHouse {
  return (HOUSES as readonly string[]).includes(h);
}

function toIsoDateOrUndefined(v?: string) {
  return v && v.length > 0 ? v : undefined;
}

export default function App() {
  const { data, loading, error } = useCharacters();
  const [start, setStart] = useState<string | undefined>();
  const [end, setEnd] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);

  const studentsWithDob: (Character & { dob: Date })[] = useMemo(() => {
    return data
      .filter((c) => c.hogwartsStudent)
      .map((c) => ({ c, dob: parseHpDob(c.dateOfBirth) }))
      .filter((x): x is { c: Character; dob: Date } => x.dob !== null)
      .map((x) => ({ ...x.c, dob: x.dob }));
  }, [data]);

  const startDate = start ? parseISO(start) : null;
  const endDate = end ? parseISO(end) : null;

  const filtered = useMemo(() => {
    if (!submitted) return [];
    return studentsWithDob.filter(({ dob }) => {
      const t = dob.getTime();
      if (startDate && t < startDate.getTime()) return false;
      if (endDate && t > endDate.getTime()) return false;
      return true;
    });
  }, [studentsWithDob, startDate, endDate, submitted]);

  const chartData: ChartPoint[] = useMemo(() => {
    const counts: Record<KnownHouse, number> = {
      Gryffindor: 0,
      Slytherin: 0,
      Hufflepuff: 0,
      Ravenclaw: 0,
    };

    for (const s of filtered) {
      if (isKnownHouse(s.house)) {
        counts[s.house] += 1; 
      }
    }

    return HOUSES.map((h) => ({
    house: h,
    label: HOUSE_RU[h],
    count: counts[h],
  }));
  }, [filtered]);

  const hasResult = chartData.length > 0;

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: 20 }}>
      <header style={{ marginBottom: 16 }}>
        <h1 style={{ margin: 0 }}>Hogwarts Students by House</h1>
        <p style={{ margin: '6px 0 0 0', color: '#666' }}>
          Источник данных:{' '}
          <a href="https://hp-api.onrender.com/api/characters" target="_blank">
            HP API
          </a>
        </p>
      </header>

      <DateRangeForm
        start={start}
        end={end}
        onChange={(r) => {
          if (typeof r.start !== 'undefined') setStart(toIsoDateOrUndefined(r.start));
          if (typeof r.end !== 'undefined') setEnd(toIsoDateOrUndefined(r.end));
        }}
        onSubmit={() => setSubmitted(true)}
        onReset={() => {
          setStart(undefined);
          setEnd(undefined);
          setSubmitted(false);
        }}
      />

      {loading && <p>Загрузка данных…</p>}
      {error && <p style={{ color: 'crimson' }}>Ошибка: {error}</p>}
      {!loading && submitted && !hasResult && <p>В выбранном диапазоне студентов не найдено.</p>}
      {!loading && submitted && hasResult && <HousesChart data={chartData} />}

      <footer style={{ marginTop: 24, fontSize: 13, color: '#777' }}>
        <p>
          Учитываются только персонажи с <b>hogwartsStudent = true</b> и валидной датой рождения.
        </p>
      </footer>
    </div>
  );
}
