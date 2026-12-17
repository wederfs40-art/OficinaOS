"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, ShoppingCart } from "lucide-react";

export default function PdvPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Ponto de Venda (PDV)</h1>
            <p className="text-sm text-slate-500">Venda rápida de peças e serviços no balcão</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
            <Plus className="h-4 w-4" />
            Nova Venda
          </button>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <ShoppingCart className="h-10 w-10 text-slate-300" />
          <h3 className="mt-3 font-semibold text-slate-800">Nenhuma venda em andamento</h3>
          <p className="mt-1 text-sm text-slate-500">Clique em &quot;Nova Venda&quot; para iniciar um atendimento no balcão.</p>
        </div>
      </div>
    </ErpShell>
  );
}
