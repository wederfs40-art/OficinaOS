"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, ArrowUpCircle, ArrowDownCircle, DollarSign } from "lucide-react";

const mockEntries = [
  { id: "1", type: "RECEIVABLE", description: "O.S. #1042 - Carlos Silva", due: "Hoje", amount: 1850.0, status: "ABERTO" },
  { id: "2", type: "PAYABLE", description: "Fornecedor AutoPeças Sul", due: "Amanhã", amount: 1120.0, status: "ABERTO" },
  { id: "3", type: "RECEIVABLE", description: "O.S. #1035 - Ana Paula", due: "15/12/2026", amount: 640.0, status: "PAGO" },
];

export default function FinanceiroPage() {
  const [tab, setTab] = useState<"ALL" | "RECEIVABLE" | "PAYABLE">("ALL");

  const filtered = mockEntries.filter((e) => tab === "ALL" || e.type === tab);

  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Financeiro</h1>
            <p className="text-sm text-slate-500">Contas a pagar, contas a receber, fluxo de caixa e indicadores</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
            <Plus className="h-4 w-4" />
            Novo Lançamento
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>A RECEBER</span>
              <ArrowUpCircle className="h-4 w-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-emerald-700">R$ 3.450,00</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>A PAGAR</span>
              <ArrowDownCircle className="h-4 w-4 text-red-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-red-700">R$ 1.120,00</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>SALDO PREVISTO</span>
              <DollarSign className="h-4 w-4 text-blue-600" />
            </div>
            <div className="mt-2 text-2xl font-bold text-blue-700">R$ 2.330,00</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {(["ALL", "RECEIVABLE", "PAYABLE"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                tab === t ? "bg-blue-50 text-blue-600" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {t === "ALL" ? "Todos" : t === "RECEIVABLE" ? "Contas a Receber" : "Contas a Pagar"}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Descrição</th>
                <th className="px-5 py-3">Vencimento</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 font-medium text-slate-900">{item.description}</td>
                  <td className="px-5 py-3.5 text-slate-600">{item.due}</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      {item.status}
                    </span>
                  </td>
                  <td
                    className={`px-5 py-3.5 text-right font-semibold ${
                      item.type === "RECEIVABLE" ? "text-emerald-700" : "text-red-700"
                    }`}
                  >
                    {item.type === "PAYABLE" ? "- " : "+ "}
                    {item.amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ErpShell>
  );
}
