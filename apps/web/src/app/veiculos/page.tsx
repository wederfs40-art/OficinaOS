"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, Search, Camera, Car, Trash2, X } from "lucide-react";

interface Vehicle {
  id: string;
  plate: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  customer: string;
  mileage: number;
}

const initialVehicles: Vehicle[] = [
  { id: "1", plate: "ABC-1D23", brand: "Honda", model: "Civic EXL", year: 2020, color: "Prata", customer: "Carlos Silva", mileage: 54200 },
  { id: "2", plate: "XYZ-9A87", brand: "Volkswagen", model: "Gol 1.6", year: 2018, color: "Branco", customer: "Maria Oliveira", mileage: 81400 },
  { id: "3", plate: "KLM-4F56", brand: "Toyota", model: "Corolla XEi", year: 2022, color: "Preto", customer: "Roberto Santos", mileage: 32100 },
];

export default function VeiculosPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [plate, setPlate] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("2022");
  const [color, setColor] = useState("");
  const [customer, setCustomer] = useState("");
  const [mileage, setMileage] = useState("0");

  const filtered = vehicles.filter(
    (v) =>
      v.plate.toLowerCase().includes(query.toLowerCase()) ||
      v.model.toLowerCase().includes(query.toLowerCase()) ||
      v.brand.toLowerCase().includes(query.toLowerCase()) ||
      v.customer.toLowerCase().includes(query.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!plate.trim() || !model.trim()) return;
    const item: Vehicle = {
      id: String(Date.now()),
      plate: plate.trim().toUpperCase(),
      brand: brand.trim() || "Outra",
      model: model.trim(),
      year: Number(year) || 2022,
      color: color.trim() || "Prata",
      customer: customer.trim() || "Cliente Balcão",
      mileage: Number(mileage) || 0,
    };
    setVehicles([item, ...vehicles]);
    setPlate("");
    setBrand("");
    setModel("");
    setColor("");
    setCustomer("");
    setMileage("0");
    setModalOpen(false);
  };

  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Veículos</h1>
            <p className="text-sm text-slate-500">Frota cadastrada, placas e histórico de atendimentos</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setQuery("ABC")}
              className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Camera className="h-4 w-4 text-blue-600" />
              Leitor de placa
            </button>
            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              <Plus className="h-4 w-4" />
              Novo Veículo
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por placa, modelo, marca ou cliente..."
              className="w-full rounded-md border border-slate-200 pl-9 pr-3 py-1.5 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Placa</th>
                <th className="px-5 py-3">Veículo</th>
                <th className="px-5 py-3">Ano / Cor</th>
                <th className="px-5 py-3">Km</th>
                <th className="px-5 py-3">Proprietário</th>
                <th className="px-5 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1.5 rounded bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-800">
                      <Car className="h-3.5 w-3.5 text-blue-600" />
                      {v.plate}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-medium text-slate-900">
                    {v.brand} {v.model}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    {v.year} • {v.color}
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">
                    {v.mileage.toLocaleString("pt-BR")} km
                  </td>
                  <td className="px-5 py-3.5 text-slate-700">{v.customer}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      onClick={() => setVehicles(vehicles.filter((item) => item.id !== v.id))}
                      className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      title="Excluir veículo"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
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
              <h2 className="text-lg font-bold text-slate-900">Novo Veículo</h2>
              <button onClick={() => setModalOpen(false)} className="rounded p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Placa *</label>
                  <input required value={plate} onChange={(e) => setPlate(e.target.value)} placeholder="ABC-1D23" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm uppercase outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Marca</label>
                  <input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Honda" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Modelo *</label>
                <input required value={model} onChange={(e) => setModel(e.target.value)} placeholder="Civic EXL" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Ano</label>
                  <input type="number" value={year} onChange={(e) => setYear(e.target.value)} className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Cor</label>
                  <input value={color} onChange={(e) => setColor(e.target.value)} placeholder="Prata" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Km</label>
                  <input type="number" value={mileage} onChange={(e) => setMileage(e.target.value)} className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Proprietário</label>
                <input value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Nome do cliente" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Salvar Veículo</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </ErpShell>
  );
}
