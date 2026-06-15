import { cn } from "@/lib/utils";
import type { Table } from "@/features/tables/types";
import { useReservationStore } from "@/features/reservations/store/useReservationStore";

const STATUS_LABELS: Record<Table["status"], string> = {
  available: "Disponível",
  reserved: "Reservada",
  occupied: "Ocupada",
  blocked: "Bloqueada",
  cleaning: "Limpeza",
};

const STATUS_RING: Record<Table["status"], string> = {
  available: "border-l-status-available",
  reserved: "border-l-status-reserved",
  occupied: "border-l-status-occupied",
  blocked: "border-l-status-blocked",
  cleaning: "border-l-status-cleaning",
};

const STATUS_DOT: Record<Table["status"], string> = {
  available: "bg-status-available",
  reserved: "bg-status-reserved",
  occupied: "bg-status-occupied",
  blocked: "bg-status-blocked",
  cleaning: "bg-status-cleaning",
};

interface TableCardProps {
  table: Table;
  onClick?: (t: Table) => void;
  joinedWith?: number[];
}

export function TableCard({ table, onClick, joinedWith }: TableCardProps) {
  const reservations = useReservationStore((s) => s.reservations);
  const reservation = reservations.find(
    (r) => r.id === table.currentReservationId || r.id === table.nextReservationId,
  );

  const isJoinedExpanded = joinedWith && joinedWith.length > 1;

  return (
    <button
      type="button"
      onClick={() => onClick?.(table)}
      className={cn(
        "group relative flex flex-col gap-2 overflow-hidden rounded-md border border-border/60 border-l-4",
        "bg-card px-3 py-3 text-left transition-all",
        "hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-[var(--shadow-card)]",
        "focus:outline-none focus:ring-2 focus:ring-gold/40",
        STATUS_RING[table.status],
        isJoinedExpanded && "col-span-2",
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="font-display text-xl leading-none text-foreground">
            {isJoinedExpanded
              ? `Mesas ${joinedWith!.join(" + ")}`
              : `Mesa ${table.number}`}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {(isJoinedExpanded ? joinedWith!.length * table.seats : table.seats)} lugares
          </div>
        </div>
        <span
          className={cn(
            "h-2 w-2 shrink-0 rounded-full",
            STATUS_DOT[table.status],
          )}
          aria-label={STATUS_LABELS[table.status]}
        />
      </div>

      <div className="mt-auto">
        {table.status === "available" && (
          <p className="text-xs text-status-available/90">Disponível</p>
        )}
        {table.status === "blocked" && (
          <p className="line-clamp-1 text-xs text-muted-foreground">
            {table.blockedReason ?? "Bloqueada"}
          </p>
        )}
        {table.status === "cleaning" && (
          <p className="text-xs text-status-cleaning/90">Em limpeza</p>
        )}
        {(table.status === "reserved" || table.status === "occupied") && reservation && (
          <div className="space-y-0.5">
            <p className="line-clamp-1 text-xs font-medium text-foreground">
              {reservation.customerName}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {reservation.guests} pess. · {reservation.startTime}
            </p>
          </div>
        )}
      </div>
    </button>
  );
}
