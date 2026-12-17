"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, FileText, X } from "lucide-react";

interface SimpleQuote {
  number: string;
  customer: string;
  phone: string;
  total: number;
  status: string;
}

const initialQuotes: SimpleQuote[] = [
  { number: "#ORC-204", customer: "Carlos Silva", phone: "(11) 99876-5432", total: 1450.0, status: "ENVIADO" },
  { number: "#ORC-203", customer: "Fernanda Lima", phone: "(11) 98123-4567", total: 780.0, status: "APROVADO" },
];

export default function OrcamentosSimplesPage() {
  const [quotes, setQuotes] = useState<SimpleQuote[]>(initialQuotes);
  const [modalOpen, setModalOpen] = useState(false);

  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [total, setTotal] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.trim()) return;
    setQuotes([
      {
        number: `#ORC-${205 + quotes.length}`,
        customer: customer.trim(),
        phone: phone.trim() || "Não informado",
        total: Number(total) || 0,
        status: "ABERTO",
      },
      ...quotes,
    ]);
    setCustomer("");
    setPhone("");
    setTotal("");
    setModalOpen(false);
  };

  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Orçamento simples</h1>
            <p className="text-sm text-slate-500">Orçamentos rápidos sem vínculo imediato de O.S.</p>
          </div>
          <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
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
              {quotes.map((q) => (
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Novo Orçamento</h2>
              <button onClick={() => setModalOpen(false)} className="rounded p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600">Cliente *</label>
                <input required value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Nome do cliente" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Telefone</label>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(11) 99999-9999" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Valor Total (R$)</label>
                  <input type="number" step="0.01" value={total} onChange={(e) => setTotal(e.target.value)} placeholder="0.00" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Salvar Orçamento</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </ErpShell>
  );
}
