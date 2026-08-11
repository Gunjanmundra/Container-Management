import Card from "@/components/ui/common/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: LucideIcon;
  iconBgColor?: string;
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBgColor = "bg-blue-100",
}: StatCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 sm:text-sm">
            {title}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
            {value}
          </h2>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            {subtitle}
          </p>
        </div>

        <div
          className={`flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl ${iconBgColor}`}
        >
          <Icon className="h-5 w-5 text-blue-600 sm:h-6 sm:w-6" />
        </div>
      </div>
    </Card>
  );
}