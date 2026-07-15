"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const DEFAULT_PAGE_SIZE_OPTIONS = [5, 10, 25, 50];

interface TablePaginationProps {
  page: number;
  totalPages: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  pageSizeOptions?: number[];
  totalItems: number;
  itemLabel: string;
}

export function TablePagination({
  page,
  totalPages,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = DEFAULT_PAGE_SIZE_OPTIONS,
  totalItems,
  itemLabel,
}: TablePaginationProps) {
  const startIndex = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const endIndex = Math.min(page * pageSize, totalItems);

  return (
    <div className="flex flex-col items-center justify-between gap-3 border-t border-border bg-card p-4 sm:flex-row">
      <div className="flex flex-wrap items-center gap-4">
        <span className="text-sm text-muted-foreground">
          {totalItems === 0
            ? `Showing 0 ${itemLabel}`
            : `Showing ${startIndex} to ${endIndex} of ${totalItems} ${itemLabel}`}
        </span>
        <div className="flex items-center gap-2">
          <label
            htmlFor="rows-per-page"
            className="text-sm text-muted-foreground"
          >
            Rows per page
          </label>
          <Select
            value={String(pageSize)}
            onValueChange={(value) => onPageSizeChange(Number(value))}
          >
            <SelectTrigger
              id="rows-per-page"
              className="h-8 w-[72px] data-[size=default]:h-8"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page === 1}
          onClick={() => onPageChange(Math.max(1, page - 1))}
          className="rounded border border-border p-1.5 text-muted-foreground transition-colors hover:bg-accent disabled:opacity-50"
        >
          <ChevronLeft className="size-[18px]" />
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onPageChange(num)}
            aria-current={num === page ? "page" : undefined}
            className={cn(
              "h-8 min-w-8 rounded px-2 text-sm font-medium transition-colors",
              num === page
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-accent"
            )}
          >
            {num}
          </button>
        ))}
        <button
          type="button"
          aria-label="Next page"
          disabled={page === totalPages}
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          className="rounded border border-border p-1.5 text-muted-foreground transition-colors hover:bg-accent disabled:opacity-50"
        >
          <ChevronRight className="size-[18px]" />
        </button>
      </div>
    </div>
  );
}
