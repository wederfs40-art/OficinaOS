"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { RefreshCw, Radio } from "lucide-react";

const kanbanColumns = [
  {
    id: "AGUARDANDO_PECAS",
    title: "AGUARDANDO PEÇAS",
    cards: [
      { number: "#1041", vehicle: "VW Gol 2018", plate: "XYZ-9A87", customer: "Maria Oliveira", responsible: "Pedro", due: "Amanhã, 12:00" },
    ],
  },
  {
    id: "OFICINA",
    title: "OFICINA",
    cards: [
      { number: "#1043", vehicle: "Fiat Argo 2021", plate: "DEF-5G67", customer: "Lucas Mendes", responsible: "Carlos", due: "Hoje, 18:00" },
    ],
  },
  {
    id: "REALIZANDO_SERVICO",
    title: "REALIZANDO SERVIÇO",
    cards: [
      { number: "#1042", vehicle: "Honda Civic 2020", plate: "ABC-1D23", customer: "Carlos Silva", responsible: "João", due: "Hoje, 17:30" },
    ],
  },
  {
    id: "SUPERVISAO",
    title: "SUPERVISÃO",
    cards: [
      { number: "#1038", vehicle: "Toyota Corolla 2022", plate: "KLM-4F56", customer: "Roberto Santos", responsible: "João", due: "1 dia atraso" },
    ],
  },
];

export default function KanbanPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Kanban OS</h1>
            <p className="text-sm text-slate-500">Visão de pátio por etapa e localização</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              <Radio className="h-3.5 w-3.5" />
              Ao vivo
            </span>
            <button className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <RefreshCw className="h-4 w-4" />
              Atualizar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {kanbanColumns.map((col) => (
            <div
              key={col.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-slate-100/70 p-3"
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  {col.title}
                </h2>
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-600 shadow-2xs">
                  {col.cards.length}
                </span>
              </div>

              <div className="space-y-3">
                {col.cards.map((card) => (
                  <div
                    key={card.number}
                    className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-2xs hover:border-blue-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-600">{card.number}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700">
                        {card.plate}
                      </span>
                    </div>
                    <div className="mt-1.5 font-semibold text-slate-900">{card.vehicle}</div>
                    <div className="mt-1 text-xs text-slate-500">Cliente: {card.customer}</div>
                    <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-slate-500">
                      <span>Resp.: {card.responsible}</span>
                      <span className="font-medium text-slate-700">{card.due}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ErpShell>
  );
}
