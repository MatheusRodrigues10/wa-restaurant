import { createFileRoute } from "@tanstack/react-router";
import { operatingHoursMock } from "@/features/operating-hours/mocks/operating-hours.mock";

export const Route = createFileRoute("/operating-hours")({
  head: () => ({ meta: [{ title: "Funcionamento — WA Restaurant" }] }),
  component: OperatingHoursPage,
});

const DAYS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

function OperatingHoursPage() {
  return (
    <div className="mx-auto w-full max-w-[1100px] px-4 py-6 md:px-8 md:py-10">
      <header className="mb-8">
        <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Operação</p>
        <h1 className="mt-1 font-display text-4xl text-foreground">Horários de funcionamento</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Defina almoço, jantar e tempos padrão de reserva e limpeza.
        </p>
      </header>

      <div className="space-y-3">
        {DAYS.map((day, idx) => {
          const periods = operatingHoursMock.filter((o) => o.weekDay === idx);
          return (
            <div key={day} className="rounded-md border border-border/60 bg-card p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg text-foreground">{day}</h3>
                <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  {periods.length === 0 ? "Fechado" : `${periods.length} períodos`}
                </span>
              </div>
              {periods.length > 0 && (
                <div className="mt-3 grid gap-2 md:grid-cols-2">
                  {periods.map((p) => (
                    <div key={p.id} className="rounded-md border border-gold/20 bg-background/40 p-3">
                      <div className="text-[10px] uppercase tracking-[0.22em] text-gold">
                        {p.period === "lunch" ? "Almoço" : "Jantar"}
                      </div>
                      <div className="mt-1 font-display text-xl text-foreground">
                        {p.openingTime} – {p.closingTime}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        Reserva: {p.defaultReservationDuration}min · Limpeza: {p.defaultCleaningDuration}min
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
