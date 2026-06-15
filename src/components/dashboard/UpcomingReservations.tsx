import { useReservationStore } from "@/features/reservations/store/useReservationStore";
import { Clock, Users } from "lucide-react";

export function UpcomingReservations() {
  const reservations = useReservationStore((s) => s.reservations);

  return (
    <div className="rounded-md border border-border/60 bg-card">
      <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
        <h3 className="font-display text-lg text-foreground">Próximas reservas</h3>
        <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
          hoje
        </span>
      </div>
      <ul className="divide-y divide-border/60">
        {reservations.length === 0 && (
          <li className="px-4 py-6 text-sm text-muted-foreground">
            Nenhuma reserva próxima.
          </li>
        )}
        {reservations.map((r) => (
          <li key={r.id} className="flex items-center gap-3 px-4 py-3">
            <div className="flex h-10 w-12 flex-col items-center justify-center rounded-sm bg-background/60 text-gold">
              <Clock className="h-3 w-3" />
              <span className="text-xs font-medium">{r.startTime}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {r.customerName}
              </p>
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <Users className="h-3 w-3" />
                {r.guests} pessoas · Mesa {r.tableIds.join(" + ")}
              </p>
            </div>
            <span className="rounded-full border border-gold/30 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold">
              {r.status === "pending" ? "Pendente" : "Reservada"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
