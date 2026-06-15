import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useMemo, useState } from "react";
import { useTableStore } from "@/features/tables/store/useTableStore";
import { useReservationStore } from "@/features/reservations/store/useReservationStore";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onClose: () => void;
  prefillTableId?: number;
}

function formatPhone(value: string) {
  const numbers = value.replace(/\D/g, "").slice(0, 11);

  if (numbers.length <= 2) {
    return numbers;
  }

  if (numbers.length <= 7) {
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
  }

  return `(${numbers.slice(0, 2)}) ${numbers.slice(
    2,
    7,
  )}-${numbers.slice(7)}`;
}

export function NewReservationModal({
  open,
  onClose,
  prefillTableId,
}: Props) {
  const tables = useTableStore((s) => s.tables);
  const addReservation = useReservationStore((s) => s.addReservation);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(4);
  const [date, setDate] = useState(
    () => new Date().toISOString().slice(0, 10),
  );
  const [time, setTime] = useState("20:00");
  const [notes, setNotes] = useState("");

  const selectedTables = useMemo(() => {
    const needed = Math.ceil(guests / 4);

    const startFrom =
      prefillTableId ??
      tables.find((t) => t.status === "available")?.number ??
      1;

    const candidates: number[] = [];

    for (let n = startFrom; n <= 70 && candidates.length < needed; n++) {
      const t = tables.find((tt) => tt.number === n);

      if (
        t &&
        (t.status === "available" || t.number === prefillTableId)
      ) {
        candidates.push(n);
      }
    }

    return candidates;
  }, [guests, prefillTableId, tables]);

  const submit = () => {
    const reservationDateTime = new Date(`${date}T${time}`);
    const now = new Date();

    if (reservationDateTime < now) {
      toast.error(
        "A data e horário da reserva não podem ser anteriores ao momento atual",
      );
      return;
    }

    if (!name.trim()) {
      toast.error("Informe o nome do cliente");
      return;
    }

    if (selectedTables.length === 0) {
      toast.error("Não há mesas disponíveis");
      return;
    }

    addReservation({
      id: `r-${Date.now()}`,
      customerName: name,
      phone,
      guests,
      tableIds: selectedTables,
      date,
      startTime: time,
      endTime: addMinutes(time, 120),
      status: "reserved",
      notes,
    });

    toast.success("Reserva criada", {
      description: `${name} · ${guests} pess. · Mesa ${selectedTables.join(
        " + ",
      )}`,
    });

    onClose();

    setName("");
    setPhone("");
    setGuests(4);
    setNotes("");
    setDate(new Date().toISOString().slice(0, 10));
    setTime("20:00");
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => !v && onClose()}
    >
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            Nova reserva
          </DialogTitle>

          <DialogDescription>
            Dados do cliente e horário desejado.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <Label>Nome do cliente</Label>

              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex.: Carlos Sato"
              />
            </div>

            <div>
              <Label>Telefone</Label>

              <Input
                value={phone}
                onChange={(e) =>
                  setPhone(formatPhone(e.target.value))
                }
                placeholder="(11) 90000-0000"
              />
            </div>

            <div>
              <Label>Pessoas</Label>

              <Input
                type="number"
                min={1}
                max={40}
                value={guests}
                onChange={(e) =>
                  setGuests(Number(e.target.value))
                }
              />
            </div>

            <div>
              <Label>Data</Label>

              <Input
                type="date"
                value={date}
                min={new Date().toISOString().split("T")[0]}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <div>
              <Label>Horário</Label>

              <Input
                type="time"
                value={time}
                min={
                  date ===
                  new Date().toISOString().split("T")[0]
                    ? new Date()
                        .toTimeString()
                        .slice(0, 5)
                    : undefined
                }
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>

          <div className="rounded-md border border-gold/30 bg-background/40 p-3">
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Mesas selecionadas
            </div>

            <div className="mt-2 flex flex-wrap gap-2">
              {selectedTables.length === 0 && (
                <span className="text-sm text-muted-foreground">
                  Sem mesas disponíveis
                </span>
              )}

              {selectedTables.map((n) => (
                <div
                  key={n}
                  className="rounded-sm border border-gold/40 bg-card px-3 py-2 text-center"
                >
                  <div className="font-display text-lg leading-none text-foreground">
                    Mesa {n}
                  </div>

                  <div className="text-[10px] tracking-widest text-muted-foreground">
                    4 lugares
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Label>Observações</Label>

            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Aniversário, restrições alimentares..."
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="ghost"
            onClick={onClose}
          >
            Cancelar
          </Button>

          <Button onClick={submit}>
            Confirmar reserva
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function addMinutes(time: string, minutes: number) {
  const [h, m] = time.split(":").map(Number);

  const d = new Date();

  d.setHours(h, m + minutes, 0, 0);

  return `${String(d.getHours()).padStart(
    2,
    "0",
  )}:${String(d.getMinutes()).padStart(2, "0")}`;
}