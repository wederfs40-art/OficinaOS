"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Plus, Search, Package, AlertCircle, X } from "lucide-react";

interface Product {
  sku: string;
  name: string;
  brand: string;
  stock: number;
  minStock: number;
  cost: number;
  price: number;
  unit: string;
}

const initialProducts: Product[] = [
  { sku: "FIL-001", name: "Filtro de Óleo Honda Civic", brand: "Tecfil", stock: 12, minStock: 5, cost: 28.5, price: 65.0, unit: "UN" },
  { sku: "OLE-5W30", name: "Óleo Sintético 5W30 1L", brand: "Mobil", stock: 3, minStock: 10, cost: 34.0, price: 68.0, unit: "LT" },
  { sku: "PAS-102", name: "Jogo Pastilha de Freio Dianteira", brand: "Cobreq", stock: 6, minStock: 4, cost: 85.0, price: 190.0, unit: "JG" },
];

export default function ProdutosPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [sku, setSku] = useState("");
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [stock, setStock] = useState("10");
  const [minStock, setMinStock] = useState("3");
  const [cost, setCost] = useState("");
  const [price, setPrice] = useState("");

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sku.toLowerCase().includes(query.toLowerCase()) ||
      p.brand.toLowerCase().includes(query.toLowerCase())
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const item: Product = {
      sku: sku.trim().toUpperCase() || `PRD-${products.length + 1}`,
      name: name.trim(),
      brand: brand.trim() || "Genérica",
      stock: Number(stock) || 0,
      minStock: Number(minStock) || 0,
      cost: Number(cost) || 0,
      price: Number(price) || 0,
      unit: "UN",
    };
    setProducts([item, ...products]);
    setSku("");
    setName("");
    setBrand("");
    setCost("");
    setPrice("");
    setModalOpen(false);
  };

  return (
    <ErpShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Produtos</h1>
            <p className="text-sm text-slate-500">Catálogo de peças, estoque mínimo e precificação</p>
          </div>
          <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700">
            <Plus className="h-4 w-4" />
            Novo Produto
          </button>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por SKU, nome ou marca..."
              className="w-full rounded-md border border-slate-200 pl-9 pr-3 py-1.5 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">SKU</th>
                <th className="px-5 py-3">Produto</th>
                <th className="px-5 py-3">Marca</th>
                <th className="px-5 py-3">Estoque</th>
                <th className="px-5 py-3 text-right">Custo</th>
                <th className="px-5 py-3 text-right">Venda</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => {
                const lowStock = p.stock <= p.minStock;
                return (
                  <tr key={p.sku} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-600">{p.sku}</td>
                    <td className="px-5 py-3.5 font-medium text-slate-900 flex items-center gap-2">
                      <Package className="h-4 w-4 text-slate-400" />
                      {p.name}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{p.brand}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          lowStock ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {lowStock && <AlertCircle className="h-3 w-3" />}
                        {p.stock} {p.unit}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right text-slate-600">
                      {p.cost.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-slate-900">
                      {p.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">Novo Produto</h2>
              <button onClick={() => setModalOpen(false)} className="rounded p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="mt-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">SKU / Código</label>
                  <input value={sku} onChange={(e) => setSku(e.target.value)} placeholder="FIL-002" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm uppercase outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Marca</label>
                  <input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Tecfil" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600">Nome do Produto *</label>
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Filtro de Ar" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Estoque Inicial</label>
                  <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Estoque Mínimo</label>
                  <input type="number" value={minStock} onChange={(e) => setMinStock(e.target.value)} className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Custo (R$)</label>
                  <input type="number" step="0.01" value={cost} onChange={(e) => setCost(e.target.value)} placeholder="0.00" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Venda (R$)</label>
                  <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="0.00" className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Salvar Produto</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </ErpShell>
  );
}
