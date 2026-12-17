"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Wallet, LockOpen } from "lucide-react";

export default function CaixaPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Caixa</h1>
            <p className="text-sm text-slate-500">Abertura, conferência e histórico de caixas</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-emerald-700">
            <LockOpen className="h-4 w-4" />
            Abrir Caixa
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Meu Caixa — Turno Atual</h2>
              <p className="text-xs text-slate-500">Saldo de abertura: R$ 200,00 • Status: Aberto</p>
            </div>
          </div>
        </div>
      </div>
    </ErpShell>
  );
}
