"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, Search, Hammer, X } from "lucide-react";

interface ServiceItem {
  id: string;
  name: string;
  workUnits: string;
  price: number;
}

const initialServices: ServiceItem[] = [
  { id: "1", name: "Troca de Óleo e Filtro", workUnits: "0.5h", price: 120.0 },
  { id: "2", name: "Alinhamento e Balanceamento 3D", workUnits: "1.0h", price: 180.0 },
  { id: "3", name: "Revisão Sistema de Freios", workUnits: "1.5h", price: 260.0 },
];

export default function ServicosPage() {
  const [services, setServices] = useState<ServiceItem[]>(initialServices);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState("");
  const [workUnits, setWorkUnits] = useState("1.0h");
  const [price, setPrice] = useState("");

  const filtered = services.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setServices([
      {
        id: String(Date.now()),
        name: name.trim(),
        workUnits: workUnits.trim() || "1.0h",
        price: Number(price) || 0,
      },
      ...services,
    ]);
    setName("");
    setPrice("");
    setModalOpen(false);
  };

  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Serviços</h1>
            <p className="text-sm text-slate-500">Tabela de mão de obra e tempário</p>
          </div>
          <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Novo Serviço</h2>
              <button onClick={() => setModalOpen(false)} className="rounded p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600">Descrição do Serviço *</label>
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Limpeza de Bicos" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Tempário</label>
                  <input value={workUnits} onChange={(e) => setWorkUnits(e.target.value)} placeholder="1.0h" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Valor (R$)</label>
                  <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0.00" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Salvar Serviço</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </ErpShell>
  );
}
