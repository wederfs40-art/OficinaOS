"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, FileSignature } from "lucide-react";

export default function ContratosPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Contratos</h1>
            <p className="text-sm text-slate-500">Gestão de contratos de clientes, frotas, colaboradores e fornecedores</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
            <Plus className="h-4 w-4" />
            Novo Contrato
          </button>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <FileSignature className="h-10 w-10 text-slate-300" />
          <h3 className="mt-3 font-semibold text-slate-800">Nenhum contrato cadastrado</h3>
          <p className="mt-1 text-sm text-slate-500">Crie modelos de contrato com controle de vigência e assinatura.</p>
        </div>
      </div>
    </ErpShell>
  );
}
