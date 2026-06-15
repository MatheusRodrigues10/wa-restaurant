import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Table } from "@/features/tables/types";
import { useReservationStore } from "@/features/reservations/store/useReservationStore";
import { useState } from "react";
import { NewReservationModal } from "@/components/reservations/NewReservationModal";
import { Calendar, Lock, Unlock, X, Eye, Plus, ClipboardList } from "lucide-react";

interface Props {
  table: Table | null;
  open: boolean;
  onClose: () => void;
}

export function TableActionsModal({ table, open, onClose }: Props) {
  const [openNew, setOpenNew] = useState(false);
  const reservations = useReservationStore((s) => s.reservations);
  if (!table) return null;

  const current = reservations.find((r) => r.id === table.currentReservationId);
  const next = reservations.find((r) => r.id === table.nextReservationId);

  const STATUS_LABEL: Record<Table["status"], string> = {
    available: "Disponível",
    reserved: "Reservada",
    occupied: "Ocupada",
    blocked: "Bloqueada",
    cleaning: "Em limpeza",
  };

  return (
    <>
      <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">
              Mesa {table.number}
            </DialogTitle>
            <DialogDescription>
              {table.seats} lugares · {STATUS_LABEL[table.status]}
            </DialogDescription>
          </DialogHeader>

          {table.status === "blocked" && (
            <div className="rounded-md border border-border/60 bg-background/40 p-3 text-sm text-muted-foreground">
              <span className="text-foreground">Motivo:</span> {table.blockedReason}
            </div>
          )}

          {(current || next) && (
            <div className="space-y-2 rounded-md border border-border/60 bg-background/40 p-3 text-sm">
              {current && (
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Em andamento</div>
                  <div className="text-foreground">{current.customerName} · {current.guests} pess.</div>
                  <div className="text-xs text-muted-foreground">{current.startTime} – {current.endTime}</div>
                </div>
              )}
              {next && !current && (
                <div>
                  <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Próxima reserva</div>
                  <div className="text-foreground">{next.customerName} · {next.guests} pess.</div>
                  <div className="text-xs text-muted-foreground">{next.startTime} – {next.endTime}</div>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 gap-2">
            {table.status === "available" && (
              <>
                <Button variant="default" onClick={() => setOpenNew(true)}>
                  <Plus /> Fazer reserva
                </Button>
                <Button variant="outline"><Lock /> Bloquear mesa</Button>
              </>
            )}
            {(table.status === "reserved" || table.status === "occupied") && (
              <>
                <Button variant="default"><Eye /> Ver detalhes</Button>
                <Button variant="outline" onClick={() => setOpenNew(true)}><Plus /> Criar reserva futura</Button>
                <Button variant="ghost" className="text-destructive"><X /> Cancelar reserva</Button>
              </>
            )}
            {table.status === "blocked" && (
              <Button variant="default"><Unlock /> Desbloquear mesa</Button>
            )}
            {table.status === "cleaning" && (
              <Button variant="outline"><Eye /> Ver reserva anterior</Button>
            )}
            <Button variant="ghost"><ClipboardList /> Reservas do dia</Button>
          </div>
        </DialogContent>
      </Dialog>

      <NewReservationModal
        open={openNew}
        onClose={() => setOpenNew(false)}
        prefillTableId={table.number}
      />
    </>
  );
}
