"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, Calendar as CalendarIcon, Clock, X } from "lucide-react";

interface Appointment {
  id: string;
  time: string;
  customer: string;
  vehicle: string;
  service: string;
  status: string;
}

const initialAppointments: Appointment[] = [
  { id: "1", time: "08:30", customer: "Carlos Silva", vehicle: "Honda Civic (ABC-1D23)", service: "Revisão 50.000 km", status: "APROVADO" },
  { id: "2", time: "10:00", customer: "Maria Oliveira", vehicle: "VW Gol (XYZ-9A87)", service: "Troca de pastilhas", status: "AGUARDANDO" },
  { id: "3", time: "14:00", customer: "Roberto Santos", vehicle: "Toyota Corolla (KLM-4F56)", service: "Alinhamento 3D", status: "ENTREGUE" },
];

export default function CalendarioPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [view, setView] = useState<"HOJE" | "SEMANA" | "MES">("HOJE");
  const [modalOpen, setModalOpen] = useState(false);

  const [time, setTime] = useState("15:00");
  const [customer, setCustomer] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [service, setService] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.trim() || !vehicle.trim()) return;
    setAppointments([
      {
        id: String(Date.now()),
        time: time.trim() || "09:00",
        customer: customer.trim(),
        vehicle: vehicle.trim(),
        service: service.trim() || "Avaliação geral",
        status: "AGUARDANDO",
      },
      ...appointments,
    ]);
    setCustomer("");
    setVehicle("");
    setService("");
    setModalOpen(false);
  };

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
            <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
              <Plus className="h-4 w-4" />
              Novo Agendamento
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white shadow-xs divide-y divide-slate-100">
          {appointments.map((apt) => (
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Novo Agendamento</h2>
              <button onClick={() => setModalOpen(false)} className="rounded p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Horário</label>
                  <input value={time} onChange={(e) => setTime(e.target.value)} placeholder="15:00" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Cliente *</label>
                  <input required value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Nome" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Veículo / Placa *</label>
                <input required value={vehicle} onChange={(e) => setVehicle(e.target.value)} placeholder="Ex: Onix (ABC-1D23)" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Serviço</label>
                <input value={service} onChange={(e) => setService(e.target.value)} placeholder="Ex: Troca de óleo" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Agendar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </ErpShell>
  );
}
