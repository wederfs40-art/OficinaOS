"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, Search, MoreVertical, Phone, Mail } from "lucide-react";

const mockCustomers = [
  { id: "1", name: "Carlos Silva", document: "123.456.789-00", phone: "(11) 99876-5432", email: "carlos@email.com", vehiclesCount: 2, active: true },
  { id: "2", name: "Maria Oliveira", document: "987.654.321-11", phone: "(11) 98765-1234", email: "maria@email.com", vehiclesCount: 1, active: true },
  { id: "3", name: "Roberto Santos", document: "456.789.123-22", phone: "(11) 97654-3210", email: "roberto@email.com", vehiclesCount: 1, active: false },
];

export default function ClientesPage() {
  const [filter, setFilter] = useState<"ALL" | "ACTIVE" | "INACTIVE">("ACTIVE");
  const [query, setQuery] = useState("");

  const filtered = mockCustomers.filter((c) => {
    const matchesStatus =
      filter === "ALL" || (filter === "ACTIVE" ? c.active : !c.active);
    const matchesQuery =
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.document.includes(query) ||
      c.phone.includes(query);
    return matchesStatus && matchesQuery;
  });

  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Clientes</h1>
            <p className="text-sm text-slate-500">Gerencie sua base de clientes e contatos</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
            <Plus className="h-4 w-4" />
            Novo Cliente
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2">
            {(["ACTIVE", "INACTIVE", "ALL"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                  filter === tab
                    ? "bg-blue-50 text-blue-600"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {tab === "ACTIVE" ? "Ativos" : tab === "INACTIVE" ? "Inativos" : "Todos"}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nome, CPF/CNPJ ou telefone..."
              className="w-full rounded-md border border-slate-200 pl-9 pr-3 py-1.5 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Cliente</th>
                <th className="px-5 py-3">CPF / CNPJ</th>
                <th className="px-5 py-3">Contato</th>
                <th className="px-5 py-3">Veículos</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((customer) => (
                <tr key={customer.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 font-medium text-slate-900">{customer.name}</td>
                  <td className="px-5 py-3.5 text-slate-600">{customer.document}</td>
                  <td className="px-5 py-3.5 text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Phone className="h-3.5 w-3.5 text-slate-400" />
                      {customer.phone}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Mail className="h-3 w-3" />
                      {customer.email}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">{customer.vehiclesCount}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        customer.active
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {customer.active ? "Ativo" : "Inativo"}
                    </span>
                  </td>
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
