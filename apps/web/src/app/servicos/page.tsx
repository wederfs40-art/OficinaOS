"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, Search, Hammer } from "lucide-react";

const mockServices = [
  { id: "1", name: "Troca de Óleo e Filtro", workUnits: "0.5h", price: 120.0 },
  { id: "2", name: "Alinhamento e Balanceamento 3D", workUnits: "1.0h", price: 180.0 },
  { id: "3", name: "Revisão Sistema de Freios", workUnits: "1.5h", price: 260.0 },
];

export default function ServicosPage() {
  const [query, setQuery] = useState("");

  const filtered = mockServices.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Serviços</h1>
            <p className="text-sm text-slate-500">Tabela de mão de obra e tempário</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
            <Plus className="h-4 w-4" />
            Novo Serviço
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar serviço..."
              className="w-full rounded-md border border-slate-200 pl-9 pr-3 py-1.5 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Serviço</th>
                <th className="px-5 py-3">Tempário</th>
                <th className="px-5 py-3 text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 font-medium text-slate-900 flex items-center gap-2">
                    <Hammer className="h-4 w-4 text-slate-400" />
                    {s.name}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{s.workUnits}</td>
                  <td className="px-5 py-3.5 text-right font-semibold text-slate-900">
                    {s.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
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
