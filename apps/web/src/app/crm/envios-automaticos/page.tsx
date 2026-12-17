"use client";

import React from "react";
import { ErpShell } from "@/components/layout/ErpShell";
import { MessageSquare } from "lucide-react";

const triggers = [
  { title: "Aviso de O.S. aberta", desc: "Envia mensagem automática no WhatsApp ao abrir uma nova O.S.", enabled: true },
  { title: "Mudança de situação da O.S.", desc: "Notifica o cliente quando o orçamento é aprovado ou veículo fica pronto.", enabled: true },
  { title: "Pesquisa de satisfação (NPS)", desc: "Envia link de avaliação após a entrega do veículo.", enabled: false },
];

export default function EnviosAutomaticosPage() {
  return (
    <ErpShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Envios automáticos</h1>
          <p className="text-sm text-slate-500">Automação de mensagens via WhatsApp</p>
        </div>

        <div className="space-y-3">
          {triggers.map((t) => (
            <div key={t.title} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-semibold text-slate-900">{t.title}</div>
                  <div className="text-xs text-slate-500">{t.desc}</div>
                </div>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  t.enabled ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"
                }`}
              >
                {t.enabled ? "Ativo" : "Inativo"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ErpShell>
  );
}
