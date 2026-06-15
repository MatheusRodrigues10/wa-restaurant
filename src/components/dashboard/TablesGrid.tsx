import { useMemo, useState } from "react";
import { useTableStore } from "@/features/tables/store/useTableStore";
import type { Table } from "@/features/tables/types";
import { TableCard } from "./TableCard";
import { TableActionsModal } from "./TableActionsModal";

export function TablesGrid() {
  const tables = useTableStore((s) => s.tables);
  const [selected, setSelected] = useState<Table | null>(null);

  // Build a set so joined tables only render once (in their primary slot).
  const renderedJoined = new Set<number>();

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
        {tables.map((t) => {
          if (t.joinedTables?.length && t.joinedTables.length > 1) {
            const primary = Math.min(...t.joinedTables);

            if (renderedJoined.has(primary)) {
              return null;
            }

            renderedJoined.add(primary);

            if (t.number !== primary) {
              return null;
            }

            return (
              <TableCard
                key={`joined-${primary}`}
                table={t}
                joinedWith={t.joinedTables}
                onClick={setSelected}
              />
            );
          }

          return (
            <TableCard
              key={t.id}
              table={t}
              onClick={setSelected}
            />
          );
        })}
      </div>

      <TableActionsModal
        table={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
