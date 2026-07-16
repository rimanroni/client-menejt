export default function DeliveryCountdown({
  date,
}: {
  date: string | null;
}) {
  if (!date) {
    return (
      <p className="text-slate-400">
        No delivery date set
      </p>
    );
  }

  const today = new Date();
  const delivery = new Date(date);

  const diff = Math.ceil(
    (delivery.getTime() -
      today.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  let text = "";

  if (diff > 0) {
    text = `${diff} day(s) remaining`;
  } else if (diff === 0) {
    text = "Delivery Today";
  } else {
    text = `${Math.abs(
      diff
    )} day(s) overdue`;
  }

  return (
    <div className="rounded-xl bg-slate-950 p-4">
      <p className="text-lg font-semibold text-white">
        {text}
      </p>
    </div>
  );
}