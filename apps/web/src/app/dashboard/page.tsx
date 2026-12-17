import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import {
  Camera,
  Plus,
  RefreshCw,
  Clock,
  CheckCircle2,
  AlertTriangle,
  CalendarClock,
  Wrench,
} from "lucide-react";

const statusCounters = [
  { label: "APROVADOS", value: 4, color: "text-emerald-600", bg: "bg-emerald-50", icon: CheckCircle2 },
  { label: "ENTREGUES", value: 18, color: "text-blue-600", bg: "bg-blue-50", icon: Wrench },
  { label: "AGUARDANDO", value: 3, color: "text-amber-600", bg: "bg-amber-50", icon: Clock },
  { label: "PARA HOJE", value: 2, color: "text-indigo-600", bg: "bg-indigo-50", icon: CalendarClock },
  { label: "ATRASADOS", value: 1, color: "text-red-600", bg: "bg-red-50", icon: AlertTriangle },
];

const openOrders = [
  {
    number: "#1042",
    vehicle: "Honda Civic 2020 • ABC-1D23",
    customer: "Carlos Silva",
    status: "APROVADO",
    location: "REALIZANDO SERVIÇO",
    responsible: "João (Mecânico)",
    due: "Hoje, 17:30",
  },
  {
    number: "#1041",
    vehicle: "VW Gol 2018 • XYZ-9A87",
    customer: "Maria Oliveira",
    status: "AGUARDANDO",
    location: "AGUARDANDO PEÇAS",
    responsible: "Pedro (Mecânico)",
    due: "Amanhã, 12:00",
  },
  {
    number: "#1038",
    vehicle: "Toyota Corolla 2022 • KLM-4F56",
    customer: "Roberto Santos",
    status: "ATRASADO",
    location: "SUPERVISÃO",
    responsible: "João (Mecânico)",
    due: "Ontem (1 dia atraso)",
  },
];

export default function DashboardPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Visão geral</h1>
            <p className="text-sm text-slate-500">
              Acompanhamento operacional e financeiro em tempo real
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
              <Camera className="h-4 w-4 text-blue-600" />
              Leitura de placa
            </button>
            <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700">
              <Plus className="h-4 w-4" />
              Nova O.S.
            </button>
            <button className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50" title="Atualizar">
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Counters */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {statusCounters.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-wide text-slate-500">
                    {item.label}
                  </span>
                  <span className={`rounded-lg p-1.5 ${item.bg} ${item.color}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <div className={`mt-2 text-2xl font-bold ${item.color}`}>
                  {item.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Grid: OS em aberto + Painel Lateral */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* OS em aberto */}
          <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <h2 className="font-semibold text-slate-900">O.S. em aberto</h2>
              <input
                type="text"
                placeholder="Filtrar por placa, cliente ou O.S..."
                className="w-64 rounded-md border border-slate-200 px-3 py-1.5 text-sm outline-none focus:border-blue-500"
              />
            </div>
            <div className="divide-y divide-slate-100">
              {openOrders.map((os) => (
                <div
                  key={os.number}
                  className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-blue-600">{os.number}</span>
                      <span className="font-medium text-slate-900">{os.vehicle}</span>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Cliente: {os.customer} • Responsável: {os.responsible}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      {os.location}
                    </span>
                    <div className="mt-1 text-xs text-slate-500">{os.due}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Painel Lateral: Resumo Financeiro & Agenda */}
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="font-semibold text-slate-900">Financeiro (Hoje)</h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-emerald-50 p-3">
                  <div className="text-xs font-medium text-emerald-700">A Receber</div>
                  <div className="mt-1 text-lg font-bold text-emerald-800">R$ 3.450,00</div>
                </div>
                <div className="rounded-lg bg-red-50 p-3">
                  <div className="text-xs font-medium text-red-700">A Pagar</div>
                  <div className="mt-1 text-lg font-bold text-red-800">R$ 1.120,00</div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
              <h2 className="font-semibold text-slate-900">Tempo de Permanência</h2>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-sm text-slate-500">Média na oficina</span>
                <span className="text-xl font-bold text-slate-900">2,4 dias</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ErpShell>
  );
}
