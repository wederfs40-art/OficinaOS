"use client";

import React from "react";
import Link from "next/link";
import { ErpShell } from "@/components/layout/ErpShell";
import { Terminal } from "lucide-react";

const shortcuts = [
  { label: "Nova Ordem de Serviço", href: "/os" },
  { label: "Abrir Kanban OS", href: "/kanban" },
  { label: "Cadastrar Cliente", href: "/clientes" },
  { label: "Cadastrar Veículo", href: "/veiculos" },
  { label: "Lançamento Financeiro", href: "/financeiro" },
  { label: "Abrir PDV", href: "/pdv" },
];

export default function CentralComandoPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Central de Comando</h1>
          <p className="text-sm text-slate-500">Atalhos rápidos para as operações mais frequentes</p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shortcuts.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 font-medium text-slate-800 shadow-xs hover:border-blue-300 hover:text-blue-600"
            >
              <Terminal className="h-4 w-4 text-blue-600" />
              {s.label}
            </Link>
          ))}
        </div>
      </div>
    </ErpShell>
  );
}
