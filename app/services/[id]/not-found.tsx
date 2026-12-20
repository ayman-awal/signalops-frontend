"use client";

import { Server } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ServiceNotFound() {
  return (
    <div className="mx-auto max-w-[1440px]">
      <div className="flex min-h-[400px] items-center justify-center">
        <Card className="w-full max-w-md py-8 text-center">
          <CardContent className="flex flex-col items-center">
            <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Server className="size-6" />
            </div>
            <h3 className="mb-2 font-semibold text-foreground">
              Service not found
            </h3>
            <p className="mb-6 text-muted-foreground">
              The monitored service may have been removed or the link is
              invalid.
            </p>
            <Button
              type="button"
              onClick={() => {
                window.location.href = "/services";
              }}
            >
              Back to services
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
