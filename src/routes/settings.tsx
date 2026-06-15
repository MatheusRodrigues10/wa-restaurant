import { createFileRoute } from "@tanstack/react-router";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Configurações — WA Restaurant" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="mx-auto w-full max-w-[1100px] px-4 py-6 md:px-8 md:py-10">
      <header className="mb-8">
        <p className="text-[10px] uppercase tracking-[0.32em] text-gold">Preferências</p>
        <h1 className="mt-1 font-display text-4xl text-foreground">Configurações</h1>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <Section title="Mesas">
          <Field label="Quantidade total" defaultValue="70" type="number" />
          <Field label="Cadeiras por mesa" defaultValue="4" type="number" />
        </Section>

        <Section title="Tempos padrão">
          <Field label="Duração da reserva (min)" defaultValue="120" type="number" />
          <Field label="Tempo de limpeza (min)" defaultValue="30" type="number" />
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-border/60 bg-card p-5">
      <h3 className="font-display text-lg text-foreground">{title}</h3>
      <div className="mt-4 space-y-3">{children}</div>
    </div>
  );
}

function Field({ label, defaultValue, type = "text" }: { label: string; defaultValue: string; type?: string }) {
  return (
    <div>
      <Label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</Label>
      <Input className="mt-1" defaultValue={defaultValue} type={type} />
    </div>
  );
}
