"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { BarChart3 } from "lucide-react";

export default function RelatoriosFinanceiroPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Relatórios</h1>
          <p className="text-sm text-slate-500">Indicadores de faturamento, ticket médio e ranking da equipe</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">FATURAMENTO MÊS</div>
            <div className="mt-2 text-2xl font-bold text-slate-900">R$ 48.500,00</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">TICKET MÉDIO</div>
            <div className="mt-2 text-2xl font-bold text-blue-600">R$ 1.240,00</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="text-xs font-semibold text-slate-500">LUCRO BRUTO</div>
            <div className="mt-2 text-2xl font-bold text-emerald-600">R$ 25.420,00</div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
          <BarChart3 className="h-5 w-5 text-blue-600" />
          <span>Use o menu lateral para acessar também DRE e Balancete detalhados.</span>
        </div>
      </div>
    </ErpShell>
  );
}
