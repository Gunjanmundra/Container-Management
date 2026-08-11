import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

import { PageHeader } from "@/components/ui/common/page-header";
import { PageToolbar } from "@/components/ui/common/page-toolbar";

import { SearchBar } from "@/components/sales-contracts/search-bar";
import { StatusFilter } from "@/components/sales-contracts/status-filter";
import { ContractTable } from "@/components/sales-contracts/contract-table";

export default function SalesContractsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Sales Contracts"
        description="Manage all sales contracts and linked containers."
        action={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Contract
          </Button>
        }
      />

      <PageToolbar>
        <SearchBar />
        <StatusFilter />
      </PageToolbar>

      <ContractTable />
    </div>
  );
}