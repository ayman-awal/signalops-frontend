"use client";

import { formatEnumLabel } from "@/lib/format";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
  DialogTrigger,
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
import { AddServiceButton } from "@/features/services/components/add-service-button";
import { ServiceCreatedModal } from "@/features/services/components/service-created-modal";
import { createService } from "@/features/services/api/services-api";
import {
  serviceSchema,
  type ServiceFormValues,
} from "@/features/services/schemas/service-schema";
import type {
  Environment,
  MonitoredServiceResponse,
} from "@/features/services/types/service";

export function AddServiceModal() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<"form" | "success">("form");
  const [createdService, setCreatedService] =
    useState<MonitoredServiceResponse | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid, isSubmitted },
  } = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceSchema),
    defaultValues: { name: "", description: "", environment: "" },
  });

  const createServiceMutation = useMutation({
    mutationFn: createService,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
      setCreatedService(data);
      setStage("success");
    },
  });

  const closeAndReset = () => {
    setOpen(false);
    setStage("form");
    setCreatedService(null);
    createServiceMutation.reset();
    reset();
  };

  const handleOpenChange = (next: boolean) => {
    if (createServiceMutation.isPending) return;
    if (next) {
      setOpen(true);
    } else {
      closeAndReset();
    }
  };

  const onSubmit = (values: ServiceFormValues) => {
    createServiceMutation.mutate({
      name: values.name,
      description: values.description,
      environment: values.environment as Environment,
    });
  };

  const handleViewService = () => {
    if (createdService) {
      router.push(`/services/${createdService.id}`);
    }
    closeAndReset();
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<AddServiceButton />} />
      <DialogContent
        showCloseButton={false}
        className={cn(
          "gap-0 p-0",
          stage === "success" ? "sm:max-w-[600px]" : "sm:max-w-[560px]",
        )}
      >
        {stage === "form" ? (
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="flex items-start justify-between border-b border-border p-6">
              <div>
                <DialogTitle className="text-xl">
                  Add monitored service
                </DialogTitle>
                <DialogDescription className="mt-1">
                  Register a service to generate its webhook endpoint and
                  signing secret.
                </DialogDescription>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={closeAndReset}
                disabled={createServiceMutation.isPending}
                aria-label="Close"
                className="text-muted-foreground"
              >
                <X className="size-5" />
              </Button>
            </div>

            <div className="space-y-6 p-6">
              <div className="space-y-2">
                <Label
                  htmlFor="service-name"
                  className="text-xs font-medium text-muted-foreground"
                >
                  Service name
                </Label>
                <Input
                  id="service-name"
                  type="text"
                  placeholder="payments-api"
                  disabled={createServiceMutation.isPending}
                  aria-invalid={!!errors.name}
                  className="h-10"
                  {...register("name")}
                />
                {errors.name ? (
                  <p className="text-xs font-semibold text-destructive">
                    {errors.name.message}
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground">
                    Use a clear identifier for the application or system.
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label
                  htmlFor="service-description"
                  className="text-xs font-medium text-muted-foreground"
                >
                  Description
                </Label>
                <Textarea
                  id="service-description"
                  placeholder="Handles payment authorization and checkout processing."
                  disabled={createServiceMutation.isPending}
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
                  htmlFor="service-environment"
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
                      disabled={createServiceMutation.isPending}
                    >
                      <SelectTrigger
                        id="service-environment"
                        aria-invalid={!!errors.environment}
                        className="w-full data-[size=default]:h-10"
                      >
                        <SelectValue placeholder="Select environment">
                          {field.value
                            ? formatEnumLabel(field.value)
                            : undefined}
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

              {createServiceMutation.isError && (
                <Alert variant="destructive">
                  <CircleAlert />
                  <AlertDescription>
                    Unable to create service. Please try again.
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <div className="flex justify-end gap-3 border-t border-border bg-muted/30 p-6">
              <Button
                type="button"
                variant="outline"
                disabled={createServiceMutation.isPending}
                onClick={closeAndReset}
                className="h-9"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={
                  createServiceMutation.isPending || (isSubmitted && !isValid)
                }
                className="h-9 gap-2"
              >
                {createServiceMutation.isPending && (
                  <Loader2 className="size-4 animate-spin" />
                )}
                {createServiceMutation.isPending
                  ? "Creating service…"
                  : "Create service"}
              </Button>
            </div>
          </form>
        ) : (
          createdService && (
            <ServiceCreatedModal
              serviceName={createdService.name}
              environment={createdService.environment}
              webhookUrl={createdService.webhookUrl}
              webhookSecret={createdService.webhookSecret}
              onDone={closeAndReset}
              onViewService={handleViewService}
            />
          )
        )}
      </DialogContent>
    </Dialog>
  );
}
