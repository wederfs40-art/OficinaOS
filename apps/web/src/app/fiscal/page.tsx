"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Receipt, FileCheck2, Settings } from "lucide-react";

const fiscalBlocks = [
  { title: "NF-e (Notas Fiscais de Produto)", desc: "Emissão, devolução ao fornecedor, cartas de correção e inutilizações", icon: Receipt },
  { title: "NFC-e (Cupom Fiscal)", desc: "Notas de consumidor emitidas no PDV e inutilizações", icon: FileCheck2 },
  { title: "NFS-e (Nota de Serviço)", desc: "Emissão de notas de mão de obra integrada à prefeitura", icon: Receipt },
  { title: "Configurações Fiscais", desc: "Certificado digital A1, regime tributário e NCM/CFOP", icon: Settings },
];

export default function FiscalPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Fiscal</h1>
          <p className="text-sm text-slate-500">Emissão de NF-e, NFC-e, NFS-e e apuração tributária</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {fiscalBlocks.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs hover:border-blue-300">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-900">{b.title}</h2>
                    <p className="mt-0.5 text-xs text-slate-500">{b.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ErpShell>
  );
}
