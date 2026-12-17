"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Upload, FileSpreadsheet } from "lucide-react";

export default function NotasCompraPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Notas de Compra</h1>
            <p className="text-sm text-slate-500">Importação de XML de NF-e e entrada automática no estoque</p>
          </div>
          <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
            <Upload className="h-4 w-4" />
            Importar XML
          </button>
        </div>

        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <FileSpreadsheet className="h-10 w-10 text-slate-300" />
          <h3 className="mt-3 font-semibold text-slate-800">Nenhuma nota importada</h3>
          <p className="mt-1 text-sm text-slate-500">Importe o XML da NF-e do fornecedor para dar entrada nas peças.</p>
        </div>
      </div>
    </ErpShell>
  );
}
