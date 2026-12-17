"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, Calendar as CalendarIcon, Clock } from "lucide-react";

const mockAppointments = [
  { id: "1", time: "08:30", customer: "Carlos Silva", vehicle: "Honda Civic (ABC-1D23)", service: "Revisão 50.000 km", status: "APROVADO" },
  { id: "2", time: "10:00", customer: "Maria Oliveira", vehicle: "VW Gol (XYZ-9A87)", service: "Troca de pastilhas", status: "AGUARDANDO" },
  { id: "3", time: "14:00", customer: "Roberto Santos", vehicle: "Toyota Corolla (KLM-4F56)", service: "Alinhamento 3D", status: "ENTREGUE" },
];

export default function CalendarioPage() {
  const [view, setView] = useState<"HOJE" | "SEMANA" | "MES">("HOJE");

  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Agenda</h1>
            <p className="text-sm text-slate-500">Agendamentos de pátio, elevadores e retornos</p>
          </div>
          <div className="flex items-center gap-2">
            {(["HOJE", "SEMANA", "MES"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  view === v ? "bg-blue-50 text-blue-600" : "border border-slate-200 bg-white text-slate-600"
                }`}
              >
                {v}
              </button>
            ))}
            <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
              <Plus className="h-4 w-4" />
              Novo Agendamento
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white shadow-xs divide-y divide-slate-100">
          {mockAppointments.map((apt) => (
            <div key={apt.id} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-sm font-bold text-blue-700">
                  <Clock className="h-4 w-4" />
                  {apt.time}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">{apt.vehicle}</div>
                  <div className="text-xs text-slate-500">
                    {apt.customer} • {apt.service}
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                <CalendarIcon className="h-3 w-3" />
                {apt.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ErpShell>
  );
}
