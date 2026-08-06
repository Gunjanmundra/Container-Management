import {
  Package,
  Truck,
  CheckCircle,
  DollarSign,
  FileText,
  AlertTriangle,
  ShieldAlert,
  Flag,
} from "lucide-react";

import StatCard from "./stat-card";

const stats = [
  {
    title: "Total Containers",
    value: 156,
    subtitle: "Active bookings",
    icon: Package,
    iconBgColor: "bg-blue-100",
  },
  {
    title: "In Transit",
    value: 48,
    subtitle: "Currently moving",
    icon: Truck,
    iconBgColor: "bg-yellow-100",
  },
  {
    title: "Delivered",
    value: 92,
    subtitle: "Successfully delivered",
    icon: CheckCircle,
    iconBgColor: "bg-green-100",
  },
  {
    title: "Revenue",
    value: "₹1.25 Cr",
    subtitle: "Current month",
    icon: DollarSign,
    iconBgColor: "bg-emerald-100",
  },
  {
    title: "Pending Docs",
    value: 18,
    subtitle: "Awaiting upload",
    icon: FileText,
    iconBgColor: "bg-orange-100",
  },
  {
    title: "Delayed",
    value: 12,
    subtitle: "Needs attention",
    icon: AlertTriangle,
    iconBgColor: "bg-red-100",
  }
];

export default function DashboardStats() {
  return (
    <section className="grid
grid-cols-2
gap-4
xl:grid-cols-3
2xl:grid-cols-6grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => (
        <StatCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          subtitle={stat.subtitle}
          icon={stat.icon}
          iconBgColor={stat.iconBgColor}
        />
      ))}
    </section>
  );
}