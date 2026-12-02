import { IconeAjuda, IconeAjustes, IconeAnalises, IconeCategorias, IconeFaturas, IconeMetas, IconePainel, IconeRecorrentes, IconeReservas, IconeTransacoes } from '../../icons/Icones'

export const navGroups = [
  {
    title: 'Visão geral',
    items: [
      { label: 'Dashboard', to: '/', icon: IconePainel },
      { label: 'Análises', to: '/analises', icon: IconeAnalises },
    ],
  },
  {
    title: 'Finanças',
    items: [
      { label: 'Transações', to: '/transacoes', icon: IconeTransacoes },
      { label: 'Faturas', to: '/faturas', icon: IconeFaturas },
      { label: 'Categorias', to: '/categorias', icon: IconeCategorias },
      { label: 'Recorrentes', to: '/recorrentes', icon: IconeRecorrentes },
    ],
  },
  {
    title: 'Planejamento',
    items: [
      { label: 'Piggy', to: '/piggy', icon: IconeReservas },
      { label: 'Metas', to: '/metas', icon: IconeMetas },
    ],
  },
]

export const footerItems = [
  { label: 'Configurações', to: '/configuracoes', icon: IconeAjustes },
  { label: 'Ajuda', to: '/ajuda', icon: IconeAjuda },
]