import { ContractTable } from "@/components/sales-contracts/contract-table";
import { PageHeader } from "@/components/sales-contracts/page-header";
import { SearchBar } from "@/components/sales-contracts/search-bar";
import { StatusFilter } from "@/components/sales-contracts/status-filter";

export default function SalesContractsPage() {
  return (
    <div className="space-y-6">
      <PageHeader />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <SearchBar />
          <StatusFilter />
        </div>
      </div>

      <ContractTable />
    </div>
  );
}