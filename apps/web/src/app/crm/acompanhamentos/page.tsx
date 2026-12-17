"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { HeartHandshake } from "lucide-react";

export default function AcompanhamentosPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Acompanhamentos</h1>
          <p className="text-sm text-slate-500">Pós-venda, revisões programadas e retorno de clientes</p>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <HeartHandshake className="h-10 w-10 text-slate-300" />
          <h3 className="mt-3 font-semibold text-slate-800">Nenhum acompanhamento pendente</h3>
          <p className="mt-1 text-sm text-slate-500">Os lembretes de revisão e pós-venda aparecerão aqui automaticamente.</p>
        </div>
      </div>
    </ErpShell>
  );
}
