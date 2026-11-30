import { ClipboardList } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { collectTodos } from "@/data/todo"

export function DevTodoBadge() {
  if (!import.meta.env.DEV) {
    return null
  }

  const todos = collectTodos()
  if (todos.length === 0) {
    return null
  }

  return (
    <div className="fixed right-4 bottom-4 z-50">
      <Dialog>
        <DialogTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className="h-11 gap-2 rounded-lg border-border bg-card/95 px-3.5 text-sm font-medium text-foreground shadow-md backdrop-blur-sm hover:bg-muted tabular-nums"
          >
            <ClipboardList
              className="size-4 text-accent-brand"
              aria-hidden="true"
            />
            <span>TODO ({todos.length})</span>
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Remaining data items ({todos.length})</DialogTitle>
            <DialogDescription>
              Computed from null or empty data fields in development mode only.
            </DialogDescription>
          </DialogHeader>
          <ol className="flex flex-col gap-2.5 pt-1">
            {todos.map((item, index) => (
              <li
                key={item}
                className="flex gap-2.5 border-t border-border pt-2.5 text-sm text-foreground first:border-t-0 first:pt-0"
              >
                <span className="font-semibold text-primary tabular-nums">
                  {index + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </DialogContent>
      </Dialog>
    </div>
  )
}
