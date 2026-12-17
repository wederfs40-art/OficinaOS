"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, Search, Camera, Filter } from "lucide-react";

const mockOrders = [
  { number: "#1042", customer: "Carlos Silva", vehicle: "Honda Civic 2020", plate: "ABC-1D23", status: "APROVADO", location: "REALIZANDO SERVIÇO", total: 1850.0, due: "Hoje, 17:30" },
  { number: "#1041", customer: "Maria Oliveira", vehicle: "VW Gol 2018", plate: "XYZ-9A87", status: "AGUARDANDO", location: "AGUARDANDO PEÇAS", total: 920.0, due: "Amanhã, 12:00" },
  { number: "#1038", customer: "Roberto Santos", vehicle: "Toyota Corolla 2022", plate: "KLM-4F56", status: "ATRASADO", location: "SUPERVISÃO", total: 3200.0, due: "Ontem" },
  { number: "#1035", customer: "Ana Paula", vehicle: "Hyundai HB20 2021", plate: "JKL-2M34", status: "ENTREGUE", location: "FINALIZADO", total: 640.0, due: "15/12/2026" },
];

export default function OrdensServicoPage() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const filtered = mockOrders.filter((os) => {
    const matchesStatus = statusFilter === "ALL" || os.status === statusFilter;
    const matchesQuery =
      os.number.toLowerCase().includes(query.toLowerCase()) ||
      os.customer.toLowerCase().includes(query.toLowerCase()) ||
      os.plate.toLowerCase().includes(query.toLowerCase()) ||
      os.vehicle.toLowerCase().includes(query.toLowerCase());
    return matchesStatus && matchesQuery;
  });

  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Ordens de Serviço</h1>
            <p className="text-sm text-slate-500">Controle completo de orçamentos, aprovações e entregas</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Camera className="h-4 w-4 text-blue-600" />
              Leitura de placa
            </button>
            <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
              <Plus className="h-4 w-4" />
              Nova O.S.
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center gap-2">
            {["ALL", "AGUARDANDO", "APROVADO", "ATRASADO", "ENTREGUE"].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  statusFilter === st
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {st === "ALL" ? "Todas" : st}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar O.S., placa ou cliente..."
                className="w-full rounded-md border border-slate-200 pl-9 pr-3 py-1.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <button className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50">
              <Filter className="h-4 w-4" />
              Filtros
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">O.S.</th>
                <th className="px-5 py-3">Veículo / Placa</th>
                <th className="px-5 py-3">Cliente</th>
                <th className="px-5 py-3">Localização</th>
                <th className="px-5 py-3">Situação</th>
                <th className="px-5 py-3">Previsão</th>
                <th className="px-5 py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((os) => (
                <tr key={os.number} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 font-bold text-blue-600">{os.number}</td>
                  <td className="px-5 py-3.5">
                    <div className="font-medium text-slate-900">{os.vehicle}</div>
                    <div className="text-xs font-mono text-slate-500">{os.plate}</div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">{os.customer}</td>
                  <td className="px-5 py-3.5 text-xs font-medium text-slate-600">{os.location}</td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      {os.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{os.due}</td>
                  <td className="px-5 py-3.5 text-right font-semibold text-slate-900">
                    {os.total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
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
