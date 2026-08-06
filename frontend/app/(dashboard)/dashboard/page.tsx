import DashboardStats from "@/components/dashboard/dashboard-stats";
import ContainerOverview from "@/components/dashboard/container-overview";

export default function DashboardPage() {
  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
    <div>
        <h1 className="text-2xl font-bold text-gray-900 lg:text-4xl">
            Good Morning,
        </h1>

        <p className="mt-1 text-xl font-semibold text-blue-600 sm:text-2xl">
            Gunjan 👋
        </p>

        <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Monitor all your shipments and container activities.
        </p>
    </div>

</div>

      <DashboardStats />

      <ContainerOverview />
    </div>
  );
}