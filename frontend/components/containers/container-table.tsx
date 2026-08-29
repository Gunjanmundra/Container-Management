"use client";

import { useState } from "react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";

import {
  Eye,
  Pencil,
} from "lucide-react";

import { StatusBadge } from "./status-badge";
import { ContainerViewDialog } from "./container-view-dialog";
import { ContainerEditDialog } from "./container-edit-dialog";

import type {
  Container,
} from "@/types/container";

interface ContainerTableProps {
  containers: Container[];
  isLoading: boolean;
  error: string | null;
  onUpdated: () => void;
}

export function ContainerTable({
  containers,
  isLoading,
  error,
  onUpdated,
}: ContainerTableProps) {
  const [
    selectedContainer,
    setSelectedContainer,
  ] = useState<Container | null>(null);

  const [
    viewDialogOpen,
    setViewDialogOpen,
  ] = useState(false);

  const [
    editDialogOpen,
    setEditDialogOpen,
  ] = useState(false);

  const handleView = (
    container: Container
  ) => {
    setSelectedContainer(container);
    setViewDialogOpen(true);
  };

  const handleEdit = (
    container: Container
  ) => {
    setSelectedContainer(container);
    setEditDialogOpen(true);
  };

  const handleViewDialogChange = (
    open: boolean
  ) => {
    setViewDialogOpen(open);

    if (!open) {
      setSelectedContainer(null);
    }
  };

  const handleEditDialogChange = (
    open: boolean
  ) => {
    setEditDialogOpen(open);

    if (!open) {
      setSelectedContainer(null);
    }
  };

  const handleContainerUpdated = () => {
    setEditDialogOpen(false);
    setSelectedContainer(null);
    onUpdated();
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex min-h-40 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Loading containers...
          </p>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="flex min-h-40 items-center justify-center">
          <p className="text-sm text-destructive">
            {error}
          </p>
        </CardContent>
      </Card>
    );
  }

  if (containers.length === 0) {
    return (
      <Card>
        <CardContent className="flex min-h-40 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            No containers found.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  Contract No
                </TableHead>

                <TableHead>
                  Container No
                </TableHead>

                <TableHead>
                  Company
                </TableHead>

                <TableHead>
                  Job No
                </TableHead>

                <TableHead>
                  BL No
                </TableHead>

                <TableHead>
                  Destination
                </TableHead>

                <TableHead>
                  ETA
                </TableHead>

                <TableHead>
                  Status
                </TableHead>

                <TableHead>
                  Claims
                </TableHead>

                <TableHead className="text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {containers.map(
                (container) => (
                  <TableRow
                    key={container.id}
                  >
                    <TableCell className="font-medium">
                      {container.sales_contract_no ||
                        "-"}
                    </TableCell>

                    <TableCell className="font-medium">
                      {container.container_no}
                    </TableCell>

                    <TableCell>
                      {container.company_name}
                    </TableCell>

                    <TableCell>
                      {container.job_no ||
                        "-"}
                    </TableCell>

                    <TableCell>
                      {container.bl_no ||
                        "-"}
                    </TableCell>

                    <TableCell>
                      {container.destination ||
                        "-"}
                    </TableCell>

                    <TableCell>
                      {container.eta_date
                        ? new Date(
                            container.eta_date
                          ).toLocaleDateString(
                            "en-GB"
                          )
                        : "-"}
                    </TableCell>

                    <TableCell>
                      <StatusBadge
                        status={
                          container.arrival_status
                        }
                      />
                    </TableCell>

                    <TableCell>
                      {container.claims
                        ? "Yes"
                        : "No"}
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="cursor-pointer hover:bg-muted"
                          aria-label={`View ${container.container_no}`}
                          onClick={() =>
                            handleView(
                              container
                            )
                          }
                        >
                          <Eye className="h-4 w-4" />
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="cursor-pointer hover:bg-muted"
                          aria-label={`Edit ${container.container_no}`}
                          onClick={() =>
                            handleEdit(
                              container
                            )
                          }
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <ContainerViewDialog
        container={selectedContainer}
        open={viewDialogOpen}
        onOpenChange={
          handleViewDialogChange
        }
      />

      <ContainerEditDialog
        container={selectedContainer}
        open={editDialogOpen}
        onOpenChange={
          handleEditDialogChange
        }
        onUpdated={
          handleContainerUpdated
        }
      />
    </>
  );
}