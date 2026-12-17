"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, FileText } from "lucide-react";

const mockQuotes = [
  { number: "#ORC-204", customer: "Carlos Silva", phone: "(11) 99876-5432", total: 1450.0, status: "ENVIADO" },
  { number: "#ORC-203", customer: "Fernanda Lima", phone: "(11) 98123-4567", total: 780.0, status: "APROVADO" },
];

export default function OrcamentosSimplesPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Orçamento simples</h1>
            <p className="text-sm text-slate-500">Orçamentos rápidos sem vínculo imediato de O.S.</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
            <Plus className="h-4 w-4" />
            Novo Orçamento
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Número</th>
                <th className="px-5 py-3">Cliente</th>
                <th className="px-5 py-3">Telefone</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockQuotes.map((q) => (
                <tr key={q.number} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 font-bold text-blue-600 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    {q.number}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-slate-900">{q.customer}</td>
                  <td className="px-5 py-3.5 text-slate-600">{q.phone}</td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">{q.status}</span>
                  </td>
                  <td className="px-5 py-3.5 text-right font-semibold text-slate-900">
                    {q.total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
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
