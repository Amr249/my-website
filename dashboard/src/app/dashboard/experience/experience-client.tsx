"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import type { Experience } from "@/db/schema";
import {
  createExperience,
  updateExperience,
  deleteExperience,
} from "@/lib/actions/experience";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { EmptyState } from "@/components/data-table-shell";

function ExperienceForm({
  experience,
  onDone,
}: {
  experience?: Experience;
  onDone: () => void;
}) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const isEdit = Boolean(experience);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      try {
        if (isEdit && experience) {
          await updateExperience(experience.id, formData);
          toast.success("Experience updated");
        } else {
          await createExperience(formData);
          toast.success("Experience created");
        }
        onDone();
        router.refresh();
      } catch {
        toast.error("Something went wrong. Please try again.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
        <div className="grid gap-2">
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            name="company"
            defaultValue={experience?.company}
            required
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="role">Role</Label>
          <Input id="role" name="role" defaultValue={experience?.role} />
        </div>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
        <div className="grid gap-2">
          <Label htmlFor="dateRange">Date range</Label>
          <Input
            id="dateRange"
            name="dateRange"
            defaultValue={experience?.dateRange}
            placeholder="2026 – Present"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="sortOrder">Sort order</Label>
          <Input
            id="sortOrder"
            name="sortOrder"
            type="number"
            defaultValue={experience?.sortOrder ?? 0}
          />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={experience?.description}
          rows={4}
        />
      </div>
      <DialogFooter>
        <DialogClose render={<Button type="button" variant="outline" />}>
          Cancel
        </DialogClose>
        <Button type="submit" disabled={pending}>
          {pending && <Loader2 className="size-4 animate-spin" />}
          {isEdit ? "Save changes" : "Create entry"}
        </Button>
      </DialogFooter>
    </form>
  );
}

function DeleteButton({ experience }: { experience: Experience }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function onDelete() {
    startTransition(async () => {
      try {
        await deleteExperience(experience.id);
        toast.success("Experience deleted");
        setOpen(false);
        router.refresh();
      } catch {
        toast.error("Could not delete entry");
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={<Button variant="ghost" size="icon" aria-label="Delete" />}
      >
        <Trash2 className="size-4 text-destructive" />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete entry</DialogTitle>
          <DialogDescription>
            Delete the “{experience.company}” entry? This cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <Button variant="destructive" onClick={onDelete} disabled={pending}>
            {pending && <Loader2 className="size-4 animate-spin" />}
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function EditButton({ experience }: { experience: Experience }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={<Button variant="ghost" size="icon" aria-label="Edit" />}
      >
        <Pencil className="size-4" />
      </DialogTrigger>
      <DialogContent className="max-h-[90svh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit experience</DialogTitle>
          <DialogDescription>Update the entry details.</DialogDescription>
        </DialogHeader>
        <ExperienceForm
          experience={experience}
          onDone={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

export function ExperienceClient({
  experiences,
}: {
  experiences: Experience[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex justify-end">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button />}>
            <Plus className="size-4" />
            Add entry
          </DialogTrigger>
          <DialogContent className="max-h-[90svh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>New experience</DialogTitle>
              <DialogDescription>
                Add a role to your timeline.
              </DialogDescription>
            </DialogHeader>
            <ExperienceForm onDone={() => setOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {experiences.length === 0 ? (
        <EmptyState message="No experience entries yet." />
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead className="w-16 text-center">Order</TableHead>
                <TableHead className="w-28 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {experiences.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.company}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {item.role || "—"}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {item.dateRange || "—"}
                  </TableCell>
                  <TableCell className="text-center text-muted-foreground">
                    {item.sortOrder}
                  </TableCell>
                  <TableCell className="text-right">
                    <EditButton experience={item} />
                    <DeleteButton experience={item} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </>
  );
}
