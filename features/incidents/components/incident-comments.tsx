"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CircleAlert } from "lucide-react";
import { formatDisplayName, getInitials } from "@/lib/auth/format-user";
import {
  getIncidentComments,
  postIncidentComment,
} from "@/features/incidents/api/incidents-api";
import { mapCommentResponseToComment } from "@/features/incidents/lib/map-incident";
import { useStoredUser } from "@/lib/auth/use-stored-user";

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
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Comments</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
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
                <Avatar>
                  <AvatarFallback className="text-xs">
                    {getInitials(comment.authorName)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-medium text-foreground">
                      {formatDisplayName(comment.authorName)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {comment.timestamp}
                    </span>
                  </div>
                  <div className="break-words rounded-lg bg-muted/50 p-3 text-foreground">
                    {comment.body}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="flex gap-4">
          <Avatar>
            <AvatarFallback className="text-xs">
              {user ? getInitials(user.name) : ""}
            </AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <label htmlFor="comment-draft" className="sr-only">
              Add an update or investigation note
            </label>
            <Textarea
              id="comment-draft"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Add an update or investigation note…"
              disabled={addCommentMutation.isPending}
              className="min-h-[100px] resize-y"
            />
            {addCommentMutation.isError && (
              <Alert variant="destructive">
                <CircleAlert />
                <AlertDescription>
                  Unable to post comment. Please try again.
                </AlertDescription>
              </Alert>
            )}
            <div className="flex justify-end">
              <Button
                type="button"
                variant="secondary"
                disabled={
                  draft.trim().length === 0 || addCommentMutation.isPending
                }
                onClick={handleAddComment}
              >
                {addCommentMutation.isPending ? "Posting…" : "Add comment"}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
