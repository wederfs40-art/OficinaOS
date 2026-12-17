"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, ArrowUpCircle, ArrowDownCircle, DollarSign, X } from "lucide-react";

interface FinanceEntry {
  id: string;
  type: "RECEIVABLE" | "PAYABLE";
  description: string;
  due: string;
  amount: number;
  status: string;
}

const initialEntries: FinanceEntry[] = [
  { id: "1", type: "RECEIVABLE", description: "O.S. #1042 - Carlos Silva", due: "Hoje", amount: 1850.0, status: "ABERTO" },
  { id: "2", type: "PAYABLE", description: "Fornecedor AutoPeças Sul", due: "Amanhã", amount: 1120.0, status: "ABERTO" },
  { id: "3", type: "RECEIVABLE", description: "O.S. #1035 - Ana Paula", due: "15/12/2026", amount: 640.0, status: "PAGO" },
];

export default function FinanceiroPage() {
  const [entries, setEntries] = useState<FinanceEntry[]>(initialEntries);
  const [tab, setTab] = useState<"ALL" | "RECEIVABLE" | "PAYABLE">("ALL");
  const [modalOpen, setModalOpen] = useState(false);

  const [type, setType] = useState<"RECEIVABLE" | "PAYABLE">("RECEIVABLE");
  const [description, setDescription] = useState("");
  const [due, setDue] = useState("Hoje");
  const [amount, setAmount] = useState("");

  const filtered = entries.filter((e) => tab === "ALL" || e.type === tab);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    setEntries([
      {
        id: String(Date.now()),
        type,
        description: description.trim(),
        due: due.trim() || "Hoje",
        amount: Number(amount) || 0,
        status: "ABERTO",
      },
      ...entries,
    ]);
    setDescription("");
    setAmount("");
    setModalOpen(false);
  };

  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Financeiro</h1>
            <p className="text-sm text-slate-500">Contas a pagar, contas a receber, fluxo de caixa e indicadores</p>
          </div>
          <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Novo Lançamento</h2>
              <button onClick={() => setModalOpen(false)} className="rounded p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600">Tipo</label>
                <select value={type} onChange={(e) => setType(e.target.value as "RECEIVABLE" | "PAYABLE")} className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500">
                  <option value="RECEIVABLE">Conta a Receber (+)</option>
                  <option value="PAYABLE">Conta a Pagar (-)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Descrição *</label>
                <input required value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Ex: Pagamento O.S. #1045" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Vencimento</label>
                  <input value={due} onChange={(e) => setDue(e.target.value)} className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Valor (R$)</label>
                  <input type="number" step="0.01" required value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Salvar Lançamento</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </ErpShell>
  );
}
