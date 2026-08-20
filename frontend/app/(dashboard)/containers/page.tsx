"use client";

import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { ContainerDialog } from "@/components/containers/container-dialog";

import { Plus } from "lucide-react";

import { PageHeader } from "@/components/ui/common/page-header";

import { PageToolbar } from "@/components/ui/common/page-toolbar";

import { SearchBar } from "@/components/containers/search-bar";

import {
  StatusFilter,
  type ContainerStatusFilter,
} from "@/components/containers/status-filter";

import { ContainerTable } from "@/components/containers/container-table";

import containerService from "@/services/container.service";

import type { Container } from "@/types/container";

export default function ContainersPage() {
  const [dialogOpen, setDialogOpen] = useState(false);

  const [containers, setContainers] = useState<Container[]>([]);

  const [search_term, setSearchTerm] = useState("");

  const [status_filter, setStatusFilter] =
    useState<ContainerStatusFilter>("ALL");

  const [refreshKey, setRefreshKey] = useState(0);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadContainers = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const data = await containerService.getAll();

        setContainers(data);
      } catch (error) {
        console.error("Failed to load containers:", error);

        setError("Unable to load containers. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    loadContainers();
  }, [refreshKey]);

  const filtered_containers = useMemo(() => {
    const search = search_term.trim().toLowerCase();

    return containers.filter((container) => {
      const matches_search =
        !search ||
        container.container_no.toLowerCase().includes(search) ||
        container.company_name.toLowerCase().includes(search) ||
        (container.job_no?.toLowerCase().includes(search) ?? false) ||
        (container.invoice_no?.toLowerCase().includes(search) ?? false) ||
        (container.bl_no?.toLowerCase().includes(search) ?? false) ||
        (container.boe_no?.toLowerCase().includes(search) ?? false);

      const matches_status =
        status_filter === "ALL" || container.arrival_status === status_filter;

      return matches_search && matches_status;
    });
  }, [containers, search_term, status_filter]);

  const handleContainerUpdated = () => {
    setRefreshKey((current) => current + 1);
  };

  const handleContainerCreated = () => {
    setDialogOpen(false);

    setRefreshKey((current) => current + 1);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Containers"
        description="Manage containers, shipments, and their arrival status."
        action={
          <Button
            className="cursor-pointer"
            onClick={() => setDialogOpen(true)}
          >
            <Plus className="mr-2 h-4 w-4" />
            New Container
          </Button>
        }
      />

      <PageToolbar>
        <SearchBar value={search_term} onChange={setSearchTerm} />

        <StatusFilter value={status_filter} onChange={setStatusFilter} />
      </PageToolbar>

      <ContainerTable
        containers={filtered_containers}
        isLoading={isLoading}
        error={error}
        onUpdated={handleContainerUpdated}
      />

      <ContainerDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onCreated={handleContainerCreated}
      />
    </div>
  );
}
