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

const contracts = [
  {
    id: "1",
    contractNo: "SC-001",
    rate: 1000,
    approxQtyMt: 100,
    status: "OPEN" as const,
    containerCount: 5,
  },
  {
    id: "2",
    contractNo: "SC-002",
    rate: 950,
    approxQtyMt: 80,
    status: "CLOSED" as const,
    containerCount: 2,
  },
  {
    id: "3",
    contractNo: "SC-003",
    rate: 1200,
    approxQtyMt: 150,
    status: "OPEN" as const,
    containerCount: 8,
  },
];

export function ContractTable() {
  return (
    <Card>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Contract No</TableHead>
              <TableHead>Rate</TableHead>
              <TableHead>Approx Qty (MT)</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Containers</TableHead>
              <TableHead className="text-right">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {contracts.map((contract) => (
              <TableRow key={contract.id}>
                <TableCell className="font-medium">
                  {contract.contractNo}
                </TableCell>

                <TableCell>
                  ₹ {contract.rate.toFixed(2)}
                </TableCell>

                <TableCell>
                  {contract.approxQtyMt}
                </TableCell>

                <TableCell>
                  <StatusBadge
                    status={contract.status}
                  />
                </TableCell>

                <TableCell>
                  {contract.containerCount}
                </TableCell>

                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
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
  );
}