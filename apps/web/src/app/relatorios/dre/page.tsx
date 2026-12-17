"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";

const dreLines = [
  { label: "Receita Bruta de Serviços e Peças", value: 48500.0, bold: true },
  { label: "(-) Deduções e Impostos", value: -3880.0, bold: false },
  { label: "(=) Receita Líquida", value: 44620.0, bold: true },
  { label: "(-) Custo das Peças e Mão de Obra", value: -19200.0, bold: false },
  { label: "(=) Lucro Bruto", value: 25420.0, bold: true },
  { label: "(-) Despesas Operacionais", value: -9800.0, bold: false },
  { label: "(=) Lucro Líquido do Exercício", value: 15620.0, bold: true },
];

export default function DrePage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">DRE — Demonstrativo de Resultados</h1>
          <p className="text-sm text-slate-500">Regime de competência • Mês atual</p>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Conta</th>
                <th className="px-5 py-3 text-right">Valor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dreLines.map((line) => (
                <tr key={line.label} className={line.bold ? "bg-slate-50/60 font-semibold" : ""}>
                  <td className="px-5 py-3.5 text-slate-900">{line.label}</td>
                  <td
                    className={`px-5 py-3.5 text-right ${
                      line.value < 0 ? "text-red-600" : "text-emerald-700"
                    }`}
                  >
                    {line.value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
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
