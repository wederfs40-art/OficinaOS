"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, Search, Phone, Mail, X, Trash2 } from "lucide-react";

interface Customer {
  id: string;
  name: string;
  document: string;
  phone: string;
  email: string;
  vehiclesCount: number;
  active: boolean;
}

const initialCustomers: Customer[] = [
  { id: "1", name: "Carlos Silva", document: "123.456.789-00", phone: "(11) 99876-5432", email: "carlos@email.com", vehiclesCount: 2, active: true },
  { id: "2", name: "Maria Oliveira", document: "987.654.321-11", phone: "(11) 98765-1234", email: "maria@email.com", vehiclesCount: 1, active: true },
  { id: "3", name: "Roberto Santos", document: "456.789.123-22", phone: "(11) 97654-3210", email: "roberto@email.com", vehiclesCount: 1, active: false },
];

export default function ClientesPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [filter, setFilter] = useState<"ALL" | "ACTIVE" | "INACTIVE">("ACTIVE");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState("");
  const [document, setDocument] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const filtered = customers.filter((c) => {
    const matchesStatus =
      filter === "ALL" || (filter === "ACTIVE" ? c.active : !c.active);
    const matchesQuery =
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.document.includes(query) ||
      c.phone.includes(query);
    return matchesStatus && matchesQuery;
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const newCustomer: Customer = {
      id: String(Date.now()),
      name: name.trim(),
      document: document.trim() || "Não informado",
      phone: phone.trim() || "Não informado",
      email: email.trim() || "Não informado",
      vehiclesCount: 0,
      active: true,
    };
    setCustomers([newCustomer, ...customers]);
    setName("");
    setDocument("");
    setPhone("");
    setEmail("");
    setModalOpen(false);
  };

  const toggleStatus = (id: string) => {
    setCustomers(customers.map((c) => (c.id === id ? { ...c, active: !c.active } : c)));
  };

  const removeCustomer = (id: string) => {
    setCustomers(customers.filter((c) => c.id !== id));
  };

  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Clientes</h1>
            <p className="text-sm text-slate-500">Gerencie sua base de clientes e contatos</p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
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
                    <button
                      onClick={() => toggleStatus(customer.id)}
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        customer.active
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                      title="Clique para alternar Ativo/Inativo"
                    >
                      {customer.active ? "Ativo" : "Inativo"}
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      onClick={() => removeCustomer(customer.id)}
                      className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      title="Excluir cliente"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Novo Cliente */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Novo Cliente</h2>
              <button onClick={() => setModalOpen(false)} className="rounded p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600">Nome completo *</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: João da Silva"
                  className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">CPF / CNPJ</label>
                <input
                  value={document}
                  onChange={(e) => setDocument(e.target.value)}
                  placeholder="000.000.000-00"
                  className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Telefone / WhatsApp</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">E-mail</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="cliente@email.com"
                    className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Salvar Cliente
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </ErpShell>
  );
}
