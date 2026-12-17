"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, Search, Camera, Car, MoreVertical } from "lucide-react";

const mockVehicles = [
  { id: "1", plate: "ABC-1D23", brand: "Honda", model: "Civic EXL", year: 2020, color: "Prata", customer: "Carlos Silva", mileage: 54200 },
  { id: "2", plate: "XYZ-9A87", brand: "Volkswagen", model: "Gol 1.6", year: 2018, color: "Branco", customer: "Maria Oliveira", mileage: 81400 },
  { id: "3", plate: "KLM-4F56", brand: "Toyota", model: "Corolla XEi", year: 2022, color: "Preto", customer: "Roberto Santos", mileage: 32100 },
];

export default function VeiculosPage() {
  const [query, setQuery] = useState("");

  const filtered = mockVehicles.filter(
    (v) =>
      v.plate.toLowerCase().includes(query.toLowerCase()) ||
      v.model.toLowerCase().includes(query.toLowerCase()) ||
      v.brand.toLowerCase().includes(query.toLowerCase()) ||
      v.customer.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Veículos</h1>
            <p className="text-sm text-slate-500">Frota cadastrada, placas e histórico de atendimentos</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Camera className="h-4 w-4 text-blue-600" />
              Leitor de placa
            </button>
            <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
              <Plus className="h-4 w-4" />
              Novo Veículo
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por placa, modelo, marca ou cliente..."
              className="w-full rounded-md border border-slate-200 pl-9 pr-3 py-1.5 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Placa</th>
                <th className="px-5 py-3">Veículo</th>
                <th className="px-5 py-3">Ano / Cor</th>
                <th className="px-5 py-3">Km</th>
                <th className="px-5 py-3">Proprietário</th>
                <th className="px-5 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1.5 rounded bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-800">
                      <Car className="h-3.5 w-3.5 text-blue-600" />
                      {v.plate}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-medium text-slate-900">
                    {v.brand} {v.model}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    {v.year} • {v.color}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    {v.mileage.toLocaleString("pt-BR")} km
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">{v.customer}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                      <MoreVertical className="h-4 w-4" />
                    </button>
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
