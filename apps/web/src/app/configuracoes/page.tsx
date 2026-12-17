"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Building2, Users, Wrench, DollarSign, ShieldCheck } from "lucide-react";

const configSections = [
  { title: "Empresa", desc: "Dados cadastrais, CNPJ, logomarca e filiais", icon: Building2 },
  { title: "Colaboradores & Permissões", desc: "Perfis de acesso (Admin, Recepção, Mecânico)", icon: Users },
  { title: "Ordens de Serviço", desc: "Setores, situações, localizações do Kanban e checklists", icon: Wrench },
  { title: "Financeiro", desc: "Contas bancárias, formas de pagamento e plano de contas", icon: DollarSign },
  { title: "Fiscal & Segurança", desc: "Certificado digital A1, NF-e/NFC-e e auditoria", icon: ShieldCheck },
];

export default function ConfiguracoesPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Configurações</h1>
          <p className="text-sm text-slate-500">Parâmetros gerais da oficina, usuários e integrações</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {configSections.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.title}
                className="cursor-pointer rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-blue-300"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-semibold text-slate-900">{sec.title}</h2>
                    <p className="mt-0.5 text-xs text-slate-500">{sec.desc}</p>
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
