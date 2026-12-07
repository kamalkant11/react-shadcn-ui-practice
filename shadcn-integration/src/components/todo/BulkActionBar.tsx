import { CheckCheck, CircleDot, Trash2, X } from "lucide-react";
import { useState } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useTaskViewStore } from "@/stores/taskViewStore";
import type { Todo } from "@/types/todo";

interface BulkActionBarProps {
  /** Only the tasks currently visible after filtering/sorting. */
  visibleTodos: Todo[];
  onComplete: (ids: string[]) => void;
  onActivate: (ids: string[]) => void;
  onDelete: (ids: string[], onSuccess?: () => void) => void;
  updating: boolean;
  deleting: boolean;
  error: string | null;
}

const BulkActionBar = ({
  visibleTodos,
  onComplete,
  onActivate,
  onDelete,
  updating,
  deleting,
  error,
}: BulkActionBarProps) => {
  const selectedIds = useTaskViewStore((state) => state.selectedIds);
  const setSelection = useTaskViewStore((state) => state.setSelection);
  const clearSelection = useTaskViewStore((state) => state.clearSelection);
  const stopSelecting = useTaskViewStore((state) => state.stopSelecting);

  // Intersect the stored selection with what is actually on screen. This
  // protects the bulk actions if a selected task disappears (for example
  // after another tab deletes it).
  const selectedTodos = visibleTodos.filter((todo) =>
    selectedIds.includes(todo.id),
  );
  const selectedTaskIds = selectedTodos.map((todo) => todo.id);
  const selectedCount = selectedTodos.length;

  const allVisibleSelected =
    visibleTodos.length > 0 && selectedCount === visibleTodos.length;
  const someVisibleSelected = selectedCount > 0 && !allVisibleSelected;

  const allCompleted =
    selectedCount > 0 && selectedTodos.every((todo) => todo.completed);
  const allActive =
    selectedCount > 0 && selectedTodos.every((todo) => !todo.completed);

  const [deleteOpen, setDeleteOpen] = useState(false);

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelection(visibleTodos.map((todo) => todo.id));
    } else {
      clearSelection();
    }
  };

  const handleDelete = () => {
    onDelete(selectedTaskIds, () => {
      setDeleteOpen(false);
      stopSelecting();
    });
  };

  return (
    <>
      <div
        role="region"
        aria-label="Bulk actions"
        className="fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl flex-col gap-3 rounded-xl border bg-card p-3 text-card-foreground shadow-xl"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <label
              htmlFor="select-all-visible"
              className="flex cursor-pointer items-center gap-2 text-sm font-medium"
              title="Select all visible tasks"
            >
              <Checkbox
                id="select-all-visible"
                checked={allVisibleSelected}
                indeterminate={someVisibleSelected}
                onCheckedChange={handleSelectAll}
                disabled={visibleTodos.length === 0}
              />
              {allVisibleSelected ? "Clear selection" : "Select all"}
            </label>

            <span
              aria-live="polite"
              className="text-sm text-muted-foreground"
            >
              {selectedCount} selected
            </span>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={stopSelecting}
            aria-label="Exit select mode"
            className="text-muted-foreground"
          >
            <X className="size-4" />
            <span className="hidden sm:inline">Cancel</span>
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onComplete(selectedTaskIds)}
            disabled={
              selectedCount === 0 || updating || deleting || allCompleted
            }
          >
            <CheckCheck className="size-4" />
            Mark complete
          </Button>

          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onActivate(selectedTaskIds)}
            disabled={
              selectedCount === 0 || updating || deleting || allActive
            }
          >
            <CircleDot className="size-4" />
            Mark active
          </Button>

          <Button
            type="button"
            size="sm"
            variant="destructive"
            onClick={() => setDeleteOpen(true)}
            disabled={selectedCount === 0 || updating || deleting}
          >
            <Trash2 className="size-4" />
            Delete
          </Button>
        </div>

        {error && (
          <p role="alert" className="text-xs text-destructive">
            {error}
          </p>
        )}
      </div>

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete {selectedCount} task{selectedCount === 1 ? "" : "s"}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes the selected task
              {selectedCount === 1 ? "" : "s"}. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {error && (
            <p role="alert" className="text-xs text-destructive">
              {error}
            </p>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting || selectedCount === 0}
            >
              {deleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default BulkActionBar;
