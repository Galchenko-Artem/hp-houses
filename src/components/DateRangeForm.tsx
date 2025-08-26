import type { FormEvent } from 'react';

type Props = {
  start?: string;
  end?: string;
  onChange: (range: { start?: string; end?: string }) => void;
  onSubmit: () => void;
  onReset: () => void;
};

export default function DateRangeForm({ start, end, onChange, onSubmit, onReset }: Props) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="controls">
      <label className="controls__field">
        <span className="controls__label">Дата рождения с:</span>
        <input
          type="date"
          className="control"
          value={start ?? ''}
          onChange={(e) => onChange({ start: e.target.value })}
        />
      </label>

      <label className="controls__field">
        <span className="controls__label">Дата рождения по:</span>
        <input
          type="date"
          className="control"
          value={end ?? ''}
          onChange={(e) => onChange({ end: e.target.value })}
        />
      </label>

      <button type="submit" className="btn btn--primary">Построить график</button>
      <button type="button" className="btn" onClick={onReset}>Сбросить</button>
    </form>
  );
}
