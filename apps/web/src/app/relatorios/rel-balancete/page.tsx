"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";

export default function BalancetePage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Balancete</h1>
          <p className="text-sm text-slate-500">Receitas e despesas agrupadas por departamento e plano de contas</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
          Selecione o período e clique em <strong>Gerar Balancete</strong> para visualizar o detalhamento contábil.
        </div>
      </div>
    </ErpShell>
  );
}
