"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

import { PageHeader } from "@/components/ui/common/page-header";
import { PageToolbar } from "@/components/ui/common/page-toolbar";

import { SearchBar } from "@/components/sales-contracts/search-bar";

import {
  StatusFilter,
  type SalesContractStatusFilter,
} from "@/components/sales-contracts/status-filter";

import { ContractTable } from "@/components/sales-contracts/contract-table";

import { ContractDialog } from "@/components/sales-contracts/contract-dialog";

import salesContractService from "@/services/sales-contract.service";

import type { SalesContract } from "@/types/sales-contract";

export default function SalesContractsPage() {
  const [contracts, setContracts] =
    useState<SalesContract[]>([]);

  const [search_term, setSearchTerm] =
    useState("");

  const [status_filter, setStatusFilter] =
    useState<SalesContractStatusFilter>("ACTIVE");

  const [dialogOpen, setDialogOpen] =
    useState(false);

  const [refreshKey, setRefreshKey] =
    useState(0);

  const [isLoading, setIsLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  useEffect(() => {
    const loadContracts = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data =
          await salesContractService.getAll();

        setContracts(data);
      } catch (error) {
        console.error(
          "Failed to load sales contracts:",
          error
        );

        setError(
          "Unable to load sales contracts. Please try again."
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadContracts();
  }, [refreshKey]);

  const filtered_contracts = useMemo(() => {
    const search = search_term
      .trim()
      .toLowerCase();

    return contracts.filter((contract) => {
      const matches_search =
        !search ||
        contract.contract_no
          .toLowerCase()
          .includes(search);

      const matches_status =
        status_filter === "ALL" ||
        contract.status === status_filter;

      return (
        matches_search &&
        matches_status
      );
    });
  }, [
    contracts,
    search_term,
    status_filter,
  ]);

  const handleContractCreated = () => {
    setDialogOpen(false);

    setRefreshKey(
      (current) => current + 1
    );
  };

  const handleContractUpdated = () => {
    setRefreshKey(
      (current) => current + 1
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Sales Contracts"
        description="Manage all sales contracts and linked containers."
        action={
          <Button
            className="cursor-pointer"
            onClick={() =>
              setDialogOpen(true)
            }
          >
            <Plus className="mr-2 h-4 w-4" />
            New Contract
          </Button>
        }
      />

      <PageToolbar>
        <SearchBar
          value={search_term}
          onChange={setSearchTerm}
        />

        <StatusFilter
          value={status_filter}
          onChange={setStatusFilter}
        />
      </PageToolbar>

      <ContractTable
        contracts={filtered_contracts}
        isLoading={isLoading}
        error={error}
        onUpdated={handleContractUpdated}
      />

      <ContractDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onCreated={handleContractCreated}
      />
    </div>
  );
}