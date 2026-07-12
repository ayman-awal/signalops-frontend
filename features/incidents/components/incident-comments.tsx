"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import {
  getIncidentComments,
  postIncidentComment,
} from "@/features/incidents/api/incidents-api";
import { mapCommentResponseToComment } from "@/features/incidents/lib/map-incident";
import { useStoredUser } from "@/lib/auth/use-stored-user";

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function IncidentComments({ incidentId }: { incidentId: string }) {
  const user = useStoredUser();
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState("");

  const commentsQueryKey = ["incident-comments", incidentId];

  const query = useQuery({
    queryKey: commentsQueryKey,
    queryFn: () => getIncidentComments(incidentId),
  });

  const addCommentMutation = useMutation({
    mutationFn: (comment: string) => postIncidentComment(incidentId, comment),
    onSuccess: () => {
      setDraft("");
      queryClient.invalidateQueries({ queryKey: commentsQueryKey });
    },
  });

  const items = (query.data ?? []).map(mapCommentResponseToComment);

  const handleAddComment = () => {
    const body = draft.trim();
    if (body.length === 0) return;
    addCommentMutation.mutate(body);
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
      <h3 className="mb-4 font-semibold text-foreground">Comments</h3>

      {query.isLoading && (
        <div className="mb-6 space-y-4">
          {[0, 1].map((index) => (
            <div key={index} className="flex gap-4">
              <div className="size-8 flex-shrink-0 animate-pulse rounded-full bg-muted" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-32 animate-pulse rounded bg-muted" />
                <div className="h-12 w-full animate-pulse rounded bg-muted" />
              </div>
            </div>
          ))}
        </div>
      )}

      {query.isError && (
        <p className="mb-6 text-sm text-destructive">
          Unable to load comments.
        </p>
      )}

      {!query.isLoading && items.length > 0 && (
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
          {user ? getInitials(user.name) : ""}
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
            disabled={addCommentMutation.isPending}
            className="min-h-[100px] w-full resize-y rounded border border-input bg-transparent px-3 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
          />
          {addCommentMutation.isError && (
            <p className="text-xs text-destructive" role="alert">
              Unable to post comment. Please try again.
            </p>
          )}
          <div className="flex justify-end">
            <Button
              type="button"
              variant="secondary"
              disabled={draft.trim().length === 0 || addCommentMutation.isPending}
              onClick={handleAddComment}
            >
              {addCommentMutation.isPending ? "Posting…" : "Add comment"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
