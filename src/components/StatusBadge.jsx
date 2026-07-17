const STATUS_STYLES = {
  Pending: "bg-gold/15 text-gold-dark border-gold/40",
  Preparing: "bg-primary/10 text-primary border-primary/30",
  "Out for Delivery": "bg-pepper/10 text-pepper border-pepper/30",
  Delivered: "bg-primary text-white border-primary",
  Cancelled: "bg-ink/5 text-muted border-ink/20",
};

export default function StatusBadge({ status }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Pending;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${style}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}
