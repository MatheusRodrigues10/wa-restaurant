import { useMemo } from "react";
import { useTableStore } from "@/features/tables/store/useTableStore";
import { useReservationStore } from "@/features/reservations/store/useReservationStore";
import { CalendarClock, CheckCircle2, CircleSlash, Sparkles, Users, Utensils } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatItem {
  label: string;
  value: number;
  icon: typeof Users;
  tone: string;
}

export function DashboardStats() {
  const tables = useTableStore((s) => s.tables);
  const reservations = useReservationStore((s) => s.reservations);

  const stats = useMemo<StatItem[]>(() => {
    const count = (status: string) =>
      tables.filter((t) => t.status === status).length;
    return [
      { label: "Total de mesas", value: tables.length, icon: Utensils, tone: "text-foreground" },
      { label: "Disponíveis",     value: count("available"), icon: CheckCircle2, tone: "text-status-available" },
      { label: "Reservadas",      value: count("reserved"),  icon: CalendarClock, tone: "text-status-reserved" },
      { label: "Ocupadas",        value: count("occupied"),  icon: Users, tone: "text-status-occupied" },
      { label: "Em limpeza",      value: count("cleaning"),  icon: Sparkles, tone: "text-status-cleaning" },
      { label: "Bloqueadas",      value: count("blocked"),   icon: CircleSlash, tone: "text-muted-foreground" },
      { label: "Próx. reservas",  value: reservations.filter((r) => r.status === "reserved").length, icon: CalendarClock, tone: "text-gold" },
    ];
  }, [tables, reservations]);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
      {stats.map((s) => {
        const Icon = s.icon;
        return (
          <div
            key={s.label}
            className="group relative overflow-hidden rounded-md border border-border/60 bg-card p-4 transition-colors hover:border-gold/30"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                {s.label}
              </span>
              <Icon className={cn("h-4 w-4", s.tone)} />
            </div>
            <div className="mt-2 font-display text-3xl text-foreground">{s.value}</div>
          </div>
        );
      })}
    </div>
  );
}
