"use client";

import React, { useState } from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { Building2, Users, Wrench, DollarSign, ShieldCheck, Check } from "lucide-react";

const configSections = [
  { id: "empresa", title: "Empresa", desc: "Dados cadastrais, CNPJ, logomarca e filiais", icon: Building2 },
  { id: "colaboradores", title: "Colaboradores & Permissões", desc: "Perfis de acesso (Admin, Recepção, Mecânico)", icon: Users },
  { id: "os", title: "Ordens de Serviço", desc: "Setores, situações, localizações do Kanban e checklists", icon: Wrench },
  { id: "financeiro", title: "Financeiro", desc: "Contas bancárias, formas de pagamento e plano de contas", icon: DollarSign },
  { id: "fiscal", title: "Fiscal & Segurança", desc: "Certificado digital A1, NF-e/NFC-e e auditoria", icon: ShieldCheck },
] as const;

type SectionId = (typeof configSections)[number]["id"];

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState<SectionId>("empresa");
  const [savedMsg, setSavedMsg] = useState(false);

  const [companyName, setCompanyName] = useState("Oficina Matriz");
  const [cnpj, setCnpj] = useState("12.345.678/0001-90");
  const [phone, setPhone] = useState("(11) 99999-0000");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <ErpShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Configurações</h1>
          <p className="text-sm text-slate-500">Parâmetros gerais da oficina, usuários e integrações</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
          {configSections.map((sec) => {
            const Icon = sec.icon;
            const active = activeTab === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveTab(sec.id)}
                className={`text-left rounded-xl border p-4 shadow-xs transition-colors ${
                  active
                    ? "border-blue-600 bg-blue-50/50"
                    : "border-slate-200 bg-white hover:border-blue-300"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`rounded-lg p-2 ${active ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600"}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <h2 className="text-sm font-semibold text-slate-900">{sec.title}</h2>
                </div>
                <p className="mt-2 text-xs text-slate-500">{sec.desc}</p>
              </button>
            );
          })}
        </div>

        {/* Painel da aba selecionada */}
        <form onSubmit={handleSave} className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          {activeTab === "empresa" && (
            <>
              <h3 className="text-lg font-bold text-slate-900">Dados da Empresa</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Nome Fantasia</label>
                  <input
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">CNPJ</label>
                  <input
                    value={cnpj}
                    onChange={(e) => setCnpj(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600">Telefone</label>
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </>
          )}

          {activeTab === "colaboradores" && (
            <>
              <h3 className="text-lg font-bold text-slate-900">Colaboradores & Permissões</h3>
              <p className="text-sm text-slate-600">Perfis ativos: <strong>Administrador</strong>, <strong>Recepção</strong> e <strong>Mecânico</strong>.</p>
            </>
          )}

          {activeTab === "os" && (
            <>
              <h3 className="text-lg font-bold text-slate-900">Ordens de Serviço & Kanban</h3>
              <p className="text-sm text-slate-600">Colunas padrão do pátio: AGUARDANDO PEÇAS, OFICINA, REALIZANDO SERVIÇO, SUPERVISÃO.</p>
            </>
          )}

          {activeTab === "financeiro" && (
            <>
              <h3 className="text-lg font-bold text-slate-900">Parâmetros Financeiros</h3>
              <p className="text-sm text-slate-600">Formas de pagamento habilitadas: Dinheiro, PIX, Cartão de Crédito/Débito e Boleto.</p>
            </>
          )}

          {activeTab === "fiscal" && (
            <>
              <h3 className="text-lg font-bold text-slate-900">Fiscal & Segurança</h3>
              <p className="text-sm text-slate-600">Ambiente fiscal: Homologação • Certificado Digital A1: Aguardando upload.</p>
            </>
          )}

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Salvar alterações
            </button>
            {savedMsg && (
              <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600">
                <Check className="h-4 w-4" />
                Configurações salvas!
              </span>
            )}
          </div>
        </form>
      </div>
    </ErpShell>
  );
}
