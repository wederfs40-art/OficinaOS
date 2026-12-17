"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, Truck } from "lucide-react";

const mockSuppliers = [
  { name: "AutoPeças Sul Ltda", cnpj: "12.345.678/0001-90", phone: "(11) 3344-5566", category: "Peças Mecânicas" },
  { name: "Distribuidora LubriMax", cnpj: "98.765.432/0001-10", phone: "(11) 3222-1100", category: "Óleos e Filtros" },
];

export default function FornecedoresPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Fornecedores</h1>
            <p className="text-sm text-slate-500">Cadastro de fornecedores e parceiros de peças</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
            <Plus className="h-4 w-4" />
            Novo Fornecedor
          </button>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Fornecedor</th>
                <th className="px-5 py-3">CNPJ</th>
                <th className="px-5 py-3">Telefone</th>
                <th className="px-5 py-3">Categoria</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {mockSuppliers.map((s) => (
                <tr key={s.cnpj} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 font-medium text-slate-900 flex items-center gap-2">
                    <Truck className="h-4 w-4 text-slate-400" />
                    {s.name}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{s.cnpj}</td>
                  <td className="px-5 py-3.5 text-slate-600">{s.phone}</td>
                  <td className="px-5 py-3.5 text-slate-600">{s.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </ErpShell>
  );
}
