import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useReservationStore } from "@/features/reservations/store/useReservationStore";
import { Clock, Users, Trash2 } from "lucide-react";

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

export const Route = createFileRoute("/calendar")({
  head: () => ({
    meta: [{ title: "Agenda — WA Restaurant" }],
  }),
  component: CalendarPage,
});

function CalendarPage() {
  const reservations = useReservationStore((s) => s.reservations);

  const deleteReservation = useReservationStore(
    (s) => s.deleteReservation,
  );

  const [reservationToDelete, setReservationToDelete] =
    useState<string | null>(null);

  const sortedReservations = useMemo(
    () =>
      [...reservations].sort((a, b) =>
        a.startTime.localeCompare(b.startTime),
      ),
    [reservations],
  );

  const hours = useMemo(
    () => Array.from({ length: 8 }, (_, i) => `${17 + i}:00`),
    [],
  );

  return (
    <>
      <div className="mx-auto w-full max-w-[1400px] px-4 py-6 md:px-8 md:py-10">
        <header className="mb-8">
          <p className="text-[10px] uppercase tracking-[0.32em] text-gold">
            Linha do tempo
          </p>

          <h1 className="mt-1 font-display text-4xl text-foreground">
            Agenda do dia
          </h1>
        </header>

        <div className="rounded-md border border-border/60 bg-card">
          {hours.map((h, idx) => {
            const slot = sortedReservations.filter((r) =>
              r.startTime.startsWith(h.slice(0, 2)),
            );

            return (
              <div
                key={h}
                className={`grid grid-cols-[80px_1fr] gap-4 px-4 py-4 ${
                  idx ? "border-t border-border/60" : ""
                }`}
              >
                <div className="font-display text-lg text-gold">
                  {h}
                </div>

                <div className="space-y-2">
                  {slot.length === 0 && (
                    <p className="text-xs text-muted-foreground">
                      Disponível
                    </p>
                  )}

                  {slot.map((r) => (
                    <div
                      key={r.id}
                      className="flex items-center justify-between rounded-md border border-gold/20 bg-background/40 px-3 py-2"
                    >
                      <div>
                        <div className="text-sm font-medium text-foreground">
                          {r.customerName}
                        </div>

                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Users className="h-3 w-3" />
                          {r.guests} pess.
                          <span>
                            · Mesa {r.tableIds.join(" + ")}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-xs text-foreground">
                          <Clock className="h-3 w-3 text-gold" />
                          {r.startTime} – {r.endTime}
                        </div>

                        <button
                          type="button"
                          onClick={() => setReservationToDelete(r.id)}
                          className="rounded-md p-2 text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
                          title="Excluir reserva"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <AlertDialog
        open={!!reservationToDelete}
        onOpenChange={(open) => {
          if (!open) {
            setReservationToDelete(null);
          }
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Excluir reserva
            </AlertDialogTitle>

            <AlertDialogDescription>
              Tem certeza que deseja excluir esta reserva?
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
                }

                setReservationToDelete(null);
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