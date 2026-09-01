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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { StatusBadge } from "./status-badge";
import { ContractViewDialog } from "./contract-view-dialog";
import { ContractEditDialog } from "./contract-edit-dialog";

import type { SalesContract } from "@/types/sales-contract";
import salesContractService from "@/services/sales-contract.service";

interface ContractTableProps {
  contracts: SalesContract[];
  isLoading: boolean;
  error: string | null;
  onUpdated: () => void;
}

export function ContractTable({
  contracts,
  isLoading,
  error,
  onUpdated,
}: ContractTableProps) {
  const [selectedContract, setSelectedContract] =
    useState<SalesContract | null>(null);

  const [viewDialogOpen, setViewDialogOpen] =
    useState(false);

  const [editDialogOpen, setEditDialogOpen] =
    useState(false);

  const [deleteDialogOpen, setDeleteDialogOpen] =
    useState(false);

  const [contractToDelete, setContractToDelete] =
    useState<SalesContract | null>(null);

  const [isDeleting, setIsDeleting] =
    useState(false);

  const [deleteError, setDeleteError] =
    useState<string | null>(null);

  const handleView = (contract: SalesContract) => {
    setSelectedContract(contract);
    setViewDialogOpen(true);
  };

  const handleEdit = (contract: SalesContract) => {
    setSelectedContract(contract);
    setEditDialogOpen(true);
  };

  const handleDelete = (contract: SalesContract) => {
    setContractToDelete(contract);
    setDeleteError(null);
    setDeleteDialogOpen(true);
  };

  const handleViewDialogChange = (open: boolean) => {
    setViewDialogOpen(open);

    if (!open) {
      setSelectedContract(null);
    }
  };

  const handleEditDialogChange = (open: boolean) => {
    setEditDialogOpen(open);

    if (!open) {
      setSelectedContract(null);
    }
  };

  const handleDeleteDialogChange = (open: boolean) => {
    if (isDeleting) {
      return;
    }

    setDeleteDialogOpen(open);

    if (!open) {
      setContractToDelete(null);
      setDeleteError(null);
    }
  };

  const handleContractUpdated = () => {
    setEditDialogOpen(false);
    setSelectedContract(null);
    onUpdated();
  };

  const handleDeleteConfirm = async () => {
    if (!contractToDelete) {
      return;
    }

    try {
      setIsDeleting(true);
      setDeleteError(null);

      await salesContractService.delete(
        contractToDelete.id
      );

      setDeleteDialogOpen(false);
      setContractToDelete(null);

      onUpdated();
    } catch (error: any) {
      console.error(
        "Failed to delete sales contract:",
        error
      );

      const backendMessage =
        error?.response?.data?.detail;

      setDeleteError(
        backendMessage ||
          "Unable to delete sales contract. Please try again."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex min-h-40 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Loading sales contracts...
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

  if (contracts.length === 0) {
    return (
      <Card>
        <CardContent className="flex min-h-40 items-center justify-center">
          <p className="text-sm text-muted-foreground">
            No sales contracts found.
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
                <TableHead>Contract No</TableHead>

                <TableHead>Rate</TableHead>

                <TableHead>
                  Approx Qty (MT)
                </TableHead>

                <TableHead>Status</TableHead>

                <TableHead>Created By</TableHead>

                <TableHead className="text-right">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {contracts.map((contract) => (
                <TableRow key={contract.id}>
                  <TableCell className="font-medium">
                    {contract.contract_no}
                  </TableCell>

                  <TableCell>
                    ₹ {Number(contract.rate).toFixed(2)}
                  </TableCell>

                  <TableCell>
                    {Number(
                      contract.approx_qty_mt
                    ).toFixed(2)}
                  </TableCell>

                  <TableCell>
                    <StatusBadge
                      status={contract.status}
                    />
                  </TableCell>

                  <TableCell>
                    {contract.created_by.name}
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="cursor-pointer hover:bg-muted"
                        aria-label={`View ${contract.contract_no}`}
                        onClick={() =>
                          handleView(contract)
                        }
                      >
                        <Eye className="h-4 w-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        className="cursor-pointer hover:bg-muted"
                        aria-label={`Edit ${contract.contract_no}`}
                        onClick={() =>
                          handleEdit(contract)
                        }
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        className="cursor-pointer text-destructive hover:bg-destructive/10 hover:text-destructive"
                        aria-label={`Delete ${contract.contract_no}`}
                        onClick={() =>
                          handleDelete(contract)
                        }
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <ContractViewDialog
        contract={selectedContract}
        open={viewDialogOpen}
        onOpenChange={handleViewDialogChange}
      />

      <ContractEditDialog
        contract={selectedContract}
        open={editDialogOpen}
        onOpenChange={handleEditDialogChange}
        onUpdated={handleContractUpdated}
      />

      <AlertDialog
        open={deleteDialogOpen}
        onOpenChange={handleDeleteDialogChange}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete Sales Contract?
            </AlertDialogTitle>

            <AlertDialogDescription>
              Are you sure you want to delete sales
              contract{" "}
              <span className="font-medium text-foreground">
                {contractToDelete?.contract_no}
              </span>
              ? The sales contract will no longer
              appear in the active contracts list.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {deleteError && (
            <p className="text-sm text-destructive">
              {deleteError}
            </p>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel
              disabled={isDeleting}
              className="cursor-pointer"
            >
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              variant="destructive"
              disabled={isDeleting}
              className="cursor-pointer"
              onClick={(event) => {
                event.preventDefault();
                void handleDeleteConfirm();
              }}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
