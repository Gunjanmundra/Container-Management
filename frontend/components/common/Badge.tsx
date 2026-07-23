interface BadgeProps {
  status: string;
}

export default function Badge({ status }: BadgeProps) {
  const styles = {
    Delivered: "bg-green-100 text-green-700",
    "In Transit": "bg-blue-100 text-blue-700",
    Delayed: "bg-red-100 text-red-700",
    Pending: "bg-yellow-100 text-yellow-100",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status as keyof typeof styles]
      }`}
    >
      {status}
    </span>
  );
}
