"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, X } from "lucide-react";

import { cn } from "@/lib/utils";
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
import { mockServices } from "@/features/services/data/mock-services";
import {
  serviceSchema,
  type ServiceFormValues,
} from "@/features/services/schemas/service-schema";
import type { Environment } from "@/features/services/types/service";

interface CreatedService {
  id: string;
  name: string;
  environment: Environment;
}

export function AddServiceModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<"form" | "success">("form");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdService, setCreatedService] = useState<CreatedService | null>(
    null
  );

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

  const closeAndReset = () => {
    setOpen(false);
    setStage("form");
    setCreatedService(null);
    reset();
  };

  const handleOpenChange = (next: boolean) => {
    if (isSubmitting) return;
    if (next) {
      setOpen(true);
    } else {
      closeAndReset();
    }
  };

  const onSubmit = async (values: ServiceFormValues) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setCreatedService({
      id: String(mockServices.length + 1),
      name: values.name,
      environment: values.environment as Environment,
    });
    setIsSubmitting(false);
    setStage("success");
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
          stage === "success" ? "sm:max-w-[600px]" : "sm:max-w-[560px]"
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
              <button
                type="button"
                onClick={closeAndReset}
                disabled={isSubmitting}
                aria-label="Close"
                className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="space-y-2">
                <Label
                  htmlFor="service-name"
                  className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Service name
                </Label>
                <Input
                  id="service-name"
                  type="text"
                  placeholder="payments-api"
                  disabled={isSubmitting}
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
                  className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                >
                  Description
                </Label>
                <Textarea
                  id="service-description"
                  placeholder="Handles payment authorization and checkout processing."
                  disabled={isSubmitting}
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
                  className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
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
                      disabled={isSubmitting}
                    >
                      <SelectTrigger
                        id="service-environment"
                        aria-invalid={!!errors.environment}
                        className="w-full data-[size=default]:h-10"
                      >
                        <SelectValue placeholder="Select environment" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PRODUCTION">PRODUCTION</SelectItem>
                        <SelectItem value="STAGING">STAGING</SelectItem>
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
            </div>

            <div className="flex justify-end gap-3 border-t border-border bg-muted/30 p-6">
              <Button
                type="button"
                variant="outline"
                disabled={isSubmitting}
                onClick={closeAndReset}
                className="h-9"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting || (isSubmitted && !isValid)}
                className="h-9 gap-2"
              >
                {isSubmitting && <Loader2 className="size-4 animate-spin" />}
                {isSubmitting ? "Creating service…" : "Create service"}
              </Button>
            </div>
          </form>
        ) : (
          createdService && (
            <ServiceCreatedModal
              serviceName={createdService.name}
              environment={createdService.environment}
              onDone={closeAndReset}
              onViewService={handleViewService}
            />
          )
        )}
      </DialogContent>
    </Dialog>
  );
}
