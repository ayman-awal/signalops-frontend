"use client";

import { useMutation } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { deleteService } from "@/features/services/api/services-api";

interface DeleteServiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  serviceId: string;
  serviceName: string;
  onDeleted: () => void;
}

export function DeleteServiceDialog({
  open,
  onOpenChange,
  serviceId,
  serviceName,
  onDeleted,
}: DeleteServiceDialogProps) {
  const deleteServiceMutation = useMutation({
    mutationFn: () => deleteService(serviceId),
    onSuccess: () => {
      onOpenChange(false);
      onDeleted();
    },
  });

  const handleOpenChange = (next: boolean) => {
    if (deleteServiceMutation.isPending) return;
    if (!next) {
      deleteServiceMutation.reset();
    }
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle>Delete service</DialogTitle>
          <DialogDescription>
            This will permanently delete <strong>{serviceName}</strong> and
            invalidate its webhook secret. This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        {deleteServiceMutation.isError && (
          <p className="text-sm text-destructive" role="alert">
            Unable to delete service. Please try again.
          </p>
        )}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={deleteServiceMutation.isPending}
            onClick={() => handleOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            disabled={deleteServiceMutation.isPending}
            onClick={() => deleteServiceMutation.mutate()}
            className="gap-2"
          >
            {deleteServiceMutation.isPending && (
              <Loader2 className="size-4 animate-spin" />
            )}
            {deleteServiceMutation.isPending
              ? "Deleting…"
              : "Delete service"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
