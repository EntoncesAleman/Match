export function Rating({ value, reviews }: { value: number; reviews?: number }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(value));
  return (
    <div className="flex items-center gap-1 text-sm text-ink/60">
      <span className="flex text-brand-500" aria-hidden>
        {stars.map((filled, i) => (
          <span key={i}>{filled ? "★" : "☆"}</span>
        ))}
      </span>
      <span className="sr-only">{value} de 5 estrellas</span>
      {reviews !== undefined && <span>({reviews})</span>}
    </div>
  );
}
