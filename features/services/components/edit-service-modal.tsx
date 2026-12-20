"use client";

import { formatEnumLabel } from "@/lib/format";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CircleAlert, Loader2, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateService } from "@/features/services/api/services-api";
import {
  serviceSchema,
  type ServiceFormValues,
} from "@/features/services/schemas/service-schema";
import type {
  Environment,
  ServiceDetail,
} from "@/features/services/types/service";

interface EditServiceModalProps {
  service: Pick<ServiceDetail, "id" | "name" | "description" | "environment">;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditServiceModal({
  service,
  open,
  onOpenChange,
}: EditServiceModalProps) {
  const queryClient = useQueryClient();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid, isSubmitted },
  } = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      name: service.name,
      description: service.description,
      environment: service.environment,
    },
  });

  const updateServiceMutation = useMutation({
    mutationFn: (values: ServiceFormValues) =>
      updateService(service.id, {
        name: values.name,
        description: values.description,
        environment: values.environment as Environment,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["service", service.id] });
      queryClient.invalidateQueries({ queryKey: ["services"] });
      onOpenChange(false);
    },
  });

  const closeAndReset = () => {
    if (updateServiceMutation.isPending) return;
    onOpenChange(false);
    updateServiceMutation.reset();
    reset({
      name: service.name,
      description: service.description,
      environment: service.environment,
    });
  };

  const handleOpenChange = (next: boolean) => {
    if (updateServiceMutation.isPending) return;
    if (next) {
      onOpenChange(true);
    } else {
      closeAndReset();
    }
  };

  const onSubmit = (values: ServiceFormValues) => {
    updateServiceMutation.mutate(values);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="gap-0 p-0 sm:max-w-[560px]"
      >
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="flex items-start justify-between border-b border-border p-6">
            <div>
              <DialogTitle className="text-xl">Edit service</DialogTitle>
              <DialogDescription className="mt-1">
                Update this service&apos;s name, description, and environment.
              </DialogDescription>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={closeAndReset}
              disabled={updateServiceMutation.isPending}
              aria-label="Close"
              className="text-muted-foreground"
            >
              <X className="size-5" />
            </Button>
          </div>

          <div className="space-y-6 p-6">
            <div className="space-y-2">
              <Label
                htmlFor="edit-service-name"
                className="text-xs font-medium text-muted-foreground"
              >
                Service name
              </Label>
              <Input
                id="edit-service-name"
                type="text"
                disabled={updateServiceMutation.isPending}
                aria-invalid={!!errors.name}
                className="h-10"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-xs font-semibold text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="edit-service-description"
                className="text-xs font-medium text-muted-foreground"
              >
                Description
              </Label>
              <Textarea
                id="edit-service-description"
                disabled={updateServiceMutation.isPending}
                aria-invalid={!!errors.description}
                className="h-32 resize-none"
                {...register("description")}
              />
              {errors.description && (
                <p className="text-xs font-semibold text-destructive">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="edit-service-environment"
                className="text-xs font-medium text-muted-foreground"
              >
                Environment
              </Label>
              <Controller
                control={control}
                name="environment"
                render={({ field }) => (
                  <Select
                    value={field.value || undefined}
                    onValueChange={field.onChange}
                    disabled={updateServiceMutation.isPending}
                  >
                    <SelectTrigger
                      id="edit-service-environment"
                      aria-invalid={!!errors.environment}
                      className="w-full data-[size=default]:h-10"
                    >
                      <SelectValue placeholder="Select environment">
                        {field.value ? formatEnumLabel(field.value) : undefined}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PRODUCTION">Production</SelectItem>
                      <SelectItem value="STAGING">Staging</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.environment && (
                <p className="text-xs font-semibold text-destructive">
                  {errors.environment.message}
                </p>
              )}
            </div>

            {updateServiceMutation.isError && (
              <Alert variant="destructive">
                <CircleAlert />
                <AlertDescription>
                  Unable to update service. Please try again.
                </AlertDescription>
              </Alert>
            )}
          </div>

          <div className="flex justify-end gap-3 border-t border-border bg-muted/30 p-6">
            <Button
              type="button"
              variant="outline"
              disabled={updateServiceMutation.isPending}
              onClick={closeAndReset}
              className="h-9"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                updateServiceMutation.isPending || (isSubmitted && !isValid)
              }
              className={cn("h-9 gap-2")}
            >
              {updateServiceMutation.isPending && (
                <Loader2 className="size-4 animate-spin" />
              )}
              {updateServiceMutation.isPending ? "Saving…" : "Save changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
