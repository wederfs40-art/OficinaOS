"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Star } from "lucide-react";

export default function QuestionariosNpsPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Relatórios NPS</h1>
          <p className="text-sm text-slate-500">Índice de satisfação dos clientes (Promotores, Passivos e Detratores)</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 flex items-center gap-4">
          <div className="rounded-lg bg-amber-50 p-3 text-amber-600">
            <Star className="h-6 w-6" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase text-slate-500">NPS Score Atual</div>
            <div className="text-2xl font-bold text-slate-900">84 (Zona de Excelência)</div>
          </div>
        </div>
      </div>
    </ErpShell>
  );
}
