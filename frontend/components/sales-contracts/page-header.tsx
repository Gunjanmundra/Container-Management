import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export function PageHeader() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Sales Contracts
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Manage your sales contracts and linked containers.
        </p>
      </div>

      <Button>
        <Plus className="mr-2 h-4 w-4" />
        New Contract
      </Button>
    </div>
  );
}