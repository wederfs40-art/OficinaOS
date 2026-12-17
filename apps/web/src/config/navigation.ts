export interface NavItem {
  title: string;
  href: string;
  iconName: string;
  badge?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const navigationGroups: NavGroup[] = [
  {
    label: "Início",
    items: [
      { title: "Dashboard", href: "/dashboard", iconName: "LayoutDashboard" },
    ],
  },
  {
    label: "Operacional",
    items: [
      { title: "Clientes", href: "/clientes", iconName: "Users" },
      { title: "Veículos", href: "/veiculos", iconName: "Car" },
      { title: "Ordens de Serviço", href: "/os", iconName: "Wrench" },
      { title: "Kanban OS", href: "/kanban", iconName: "Kanban" },
      { title: "Orçamento simples", href: "/orcamentos-simples", iconName: "FileText" },
      { title: "Agenda", href: "/calendario", iconName: "Calendar" },
    ],
  },
  {
    label: "Financeiro & Vendas",
    items: [
      { title: "Financeiro", href: "/financeiro", iconName: "DollarSign" },
      { title: "Caixa", href: "/caixa", iconName: "Wallet" },
      { title: "Fiscal", href: "/fiscal", iconName: "Receipt" },
      { title: "Notas de Compra", href: "/notas-compra", iconName: "FileSpreadsheet" },
      { title: "Ponto de Venda (PDV)", href: "/pdv", iconName: "ShoppingCart" },
    ],
  },
  {
    label: "Catálogo & Estoque",
    items: [
      { title: "Produtos", href: "/produtos", iconName: "Package" },
      { title: "Serviços", href: "/servicos", iconName: "Hammer" },
      { title: "Fornecedores", href: "/fornecedores", iconName: "Truck" },
      { title: "Cotações", href: "/fornecedores/cotacoes", iconName: "ClipboardList" },
    ],
  },
  {
    label: "CRM & Automação",
    items: [
      { title: "Acompanhamentos", href: "/crm/acompanhamentos", iconName: "HeartHandshake" },
      { title: "Envios automáticos", href: "/crm/envios-automaticos", iconName: "MessageSquare" },
    ],
  },
  {
    label: "Relatórios",
    items: [
      { title: "Relatórios", href: "/relatorios/financeiro", iconName: "BarChart3" },
      { title: "DRE", href: "/relatorios/dre", iconName: "TrendingUp" },
      { title: "Balancete", href: "/relatorios/rel-balancete", iconName: "Scale" },
      { title: "Relatórios NPS", href: "/questionarios", iconName: "Star" },
    ],
  },
  {
    label: "Gestão & Sistema",
    items: [
      { title: "Contratos", href: "/contratos", iconName: "FileSignature" },
      { title: "Central de Comando", href: "/central-comando", iconName: "Terminal" },
      { title: "Configurações", href: "/configuracoes", iconName: "Settings" },
    ],
  },
];
