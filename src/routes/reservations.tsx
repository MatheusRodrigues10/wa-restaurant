import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useReservationStore } from "@/features/reservations/store/useReservationStore";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { Trash2 } from "lucide-react";

export const Route = createFileRoute("/reservations")({
  head: () => ({
    meta: [{ title: "Reservas — WA Restaurant" }],
  }),
  component: ReservationsPage,
});

const STATUS_LABEL: Record<string, string> = {
  pending: "Pendente",
  reserved: "Reservada",
  checked_in: "Check-in",
  finished: "Finalizada",
  cancelled: "Cancelada",
};

function ReservationsPage() {
  const reservations = useReservationStore((s) => s.reservations);
  const deleteReservation = useReservationStore(
    (s) => s.deleteReservation,
  );

  const [reservationToDelete, setReservationToDelete] =
    useState<string | null>(null);

  return (
    <>
      <div className="mx-auto w-full max-w-[1400px] px-4 py-6 md:px-8 md:py-10">
        <header className="mb-8">
          <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
            Lista completa
          </p>

          <h1 className="mt-1 font-display text-4xl text-foreground">
            Reservas
          </h1>
        </header>

        {/* MOBILE */}
        <div className="space-y-3 md:hidden">
          {reservations.map((r) => (
            <div
              key={r.id}
              className="rounded-md border border-border/60 bg-card p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-medium text-foreground">
                    {r.customerName}
                  </h3>

                  <p className="text-sm text-muted-foreground">
                    {r.phone}
                  </p>
                </div>

                <Badge
                  variant="outline"
                  className="border-gold/30 text-gold"
                >
                  {STATUS_LABEL[r.status]}
                </Badge>
              </div>

              <div className="mt-3 space-y-1 text-sm">
                <p>
                  <strong>Pessoas:</strong> {r.guests}
                </p>

                <p>
                  <strong>Mesas:</strong>{" "}
                  {r.tableIds.join(" + ")}
                </p>

                <p>
                  <strong>Início:</strong> {r.startTime}
                </p>

                <p>
                  <strong>Fim:</strong> {r.endTime}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setReservationToDelete(r.id)}
                className="mt-4 flex items-center gap-2 rounded-md bg-red-500/10 px-3 py-2 text-sm text-red-400"
              >
                <Trash2 className="h-4 w-4" />
                Excluir
              </button>
            </div>
          ))}
        </div>

        {/* TABLET + DESKTOP */}
        <div className="hidden md:block overflow-hidden rounded-md border border-border/60 bg-card">
          <div className="overflow-x-auto">
            <Table className="min-w-[900px]">
              <TableHeader>
                <TableRow className="border-border/60">
                  <TableHead>Cliente</TableHead>
                  <TableHead>Telefone</TableHead>
                  <TableHead>Pessoas</TableHead>
                  <TableHead>Mesas</TableHead>
                  <TableHead>Início</TableHead>
                  <TableHead>Fim</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[80px]">
                    Ações
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {reservations.map((r) => (
                  <TableRow
                    key={r.id}
                    className="border-border/60"
                  >
                    <TableCell className="font-medium">
                      {r.customerName}
                    </TableCell>

                    <TableCell className="text-muted-foreground">
                      {r.phone}
                    </TableCell>

                    <TableCell>{r.guests}</TableCell>

                    <TableCell>
                      {r.tableIds.join(" + ")}
                    </TableCell>

                    <TableCell>{r.startTime}</TableCell>

                    <TableCell>{r.endTime}</TableCell>

                    <TableCell>
                      <Badge
                        variant="outline"
                        className="border-gold/30 text-gold whitespace-nowrap"
                      >
                        {STATUS_LABEL[r.status]}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <button
                        type="button"
                        onClick={() =>
                          setReservationToDelete(r.id)
                        }
                        className="rounded-md p-2 text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      <AlertDialog
        open={!!reservationToDelete}
        onOpenChange={(open) => {
          if (!open) setReservationToDelete(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Excluir reserva?
            </AlertDialogTitle>

            <AlertDialogDescription>
              Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>
              Cancelar
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={() => {
                if (reservationToDelete) {
                  deleteReservation(reservationToDelete);
                  setReservationToDelete(null);
                }
              }}
              className="bg-red-600 hover:bg-red-700"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}