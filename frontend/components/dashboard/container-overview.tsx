import Card from "@/components/ui/common/card";
import ContainerToolbar from "./container-toolbar";
import ContainerTable from "./container-table";
import ContainerPagination from "./container-pagination";
import { ArrowRight } from "lucide-react";

export default function ContainerOverview() {
  return (
    <Card>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold sm:text-2xl">
            Container Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage and monitor your containers.
          </p>
        </div>

        <button className="self-start flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 sm:self-auto">
          View All
          <ArrowRight size={16} />
        </button>
      </div>

      <ContainerToolbar />

      <div className="mt-6">
        <ContainerTable />
      </div>

      <div className="mt-6">
        <ContainerPagination />
      </div>
    </Card>
  );
}