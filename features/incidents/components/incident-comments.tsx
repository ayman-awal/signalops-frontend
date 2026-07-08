"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { IncidentComment } from "@/features/incidents/types/incident";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function IncidentComments({
  comments,
}: {
  comments: IncidentComment[];
}) {
  const [items, setItems] = useState(comments);
  const [draft, setDraft] = useState("");

  const handleAddComment = () => {
    const body = draft.trim();
    if (body.length === 0) return;

    setItems((prev) => [
      ...prev,
      {
        id: `local-${Date.now()}`,
        authorName: "Ayman Awal",
        timestamp: "Just now",
        body,
      },
    ]);
    setDraft("");
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
      <h3 className="mb-4 font-semibold text-foreground">Comments</h3>

      {items.length > 0 && (
        <ul className="mb-6 space-y-4">
          {items.map((comment) => (
            <li key={comment.id} className="flex gap-4">
              <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-full border border-border bg-muted text-sm font-bold text-muted-foreground">
                {getInitials(comment.authorName)}
              </div>
              <div className="flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span className="font-medium text-foreground">
                    {comment.authorName}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {comment.timestamp}
                  </span>
                </div>
                <div className="rounded border border-border bg-muted/50 p-3 text-foreground">
                  {comment.body}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="flex gap-4">
        <div className="flex size-8 flex-shrink-0 items-center justify-center rounded-full border border-border bg-muted text-sm font-bold text-muted-foreground">
          AA
        </div>
        <div className="flex flex-1 flex-col gap-3">
          <label htmlFor="comment-draft" className="sr-only">
            Add an update or investigation note
          </label>
          <textarea
            id="comment-draft"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Add an update or investigation note…"
            className="min-h-[100px] w-full resize-y rounded border border-input bg-transparent px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          />
          <div className="flex justify-end">
            <Button
              type="button"
              variant="secondary"
              disabled={draft.trim().length === 0}
              onClick={handleAddComment}
            >
              Add comment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
