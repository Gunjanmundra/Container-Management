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

import { Eye, Pencil } from "lucide-react";

import { StatusBadge } from "./status-badge";
import { ContractViewDialog } from "./contract-view-dialog";
import { ContractEditDialog } from "./contract-edit-dialog";

import type { SalesContract } from "@/types/sales-contract";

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

  const handleView = (contract: SalesContract) => {
    setSelectedContract(contract);
    setViewDialogOpen(true);
  };

  const handleEdit = (contract: SalesContract) => {
    setSelectedContract(contract);
    setEditDialogOpen(true);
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

  const handleContractUpdated = () => {
    setEditDialogOpen(false);
    setSelectedContract(null);
    onUpdated();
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
    </>
  );
}