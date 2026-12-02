// Ícones do Piggy. Cada um é um componente React: <IconeNova size={16} />.
// A cor vem do CSS (currentColor).
// Desenhos: src/assets/icons/*.svg (kit v1.1, 43 ícones).
// Regra do kit: grade 24, traço 1,75, pontas redondas. Não passe strokeWidth
// a não ser que tenha um motivo forte.

function criarIcone(nome, desenho) {
  function Icone({ size = 24, strokeWidth = 1.75, ...props }) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        {...props}
      >
        {desenho}
      </svg>
    )
  }
  Icone.displayName = nome
  return Icone
}

// Kit v1 (33 ícones originais)
export const IconeAbrir = criarIcone('IconeAbrir', <><path d="M7 10l5 5 5-5"/></>)
export const IconeAjuda = criarIcone('IconeAjuda', <><circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.2.9-1.2 1.7v.4"/><circle cx="12" cy="16.6" r="0.95" fill="currentColor" stroke="none"/></>)
export const IconeAjustes = criarIcone('IconeAjustes', <><path d="M4 7h8.5M17.5 7H20M4 12h2.5M11.5 12H20M4 17h10.5M19.5 17h.5"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="12" r="2.5"/><circle cx="17" cy="17" r="2.5"/></>)
export const IconeAlerta = criarIcone('IconeAlerta', <><path d="M10.3 4.7a2 2 0 0 1 3.4 0l7 12.2a2 2 0 0 1-1.7 3H5a2 2 0 0 1-1.7-3z"/><path d="M12 9.5v4"/><circle cx="12" cy="16.6" r="0.95" fill="currentColor" stroke="none"/></>)
export const IconeAnalises = criarIcone('IconeAnalises', <><path d="M4 20.5h16"/><path d="M7 17v-5M12 17V6M17 17V9.5"/></>)
export const IconeAvancar = criarIcone('IconeAvancar', <><path d="M10 7l5 5-5 5"/></>)
export const IconeAvisos = criarIcone('IconeAvisos', <><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5h4"/></>)
export const IconeBuscar = criarIcone('IconeBuscar', <><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l4.5 4.5"/></>)
export const IconeCartao = criarIcone('IconeCartao', <><rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M3 10h18M7 15h3"/></>)
export const IconeCategorias = criarIcone('IconeCategorias', <><path d="M11.25 5.25A7.5 7.5 0 1 0 18.75 12.75H12.25a1 1 0 0 1-1-1z"/><path d="M13.25 4.5a1 1 0 0 1 1.1-1 7.3 7.3 0 0 1 6.15 6.15 1 1 0 0 1-1 1.1h-5.25a1 1 0 0 1-1-1z"/></>)
export const IconeConcluido = criarIcone('IconeConcluido', <><circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/></>)
export const IconeEditar = criarIcone('IconeEditar', <><path d="M14.5 5l4.5 4.5L9.5 19H5v-4.5z"/><path d="M12.5 7l4.5 4.5"/></>)
export const IconeEntrada = criarIcone('IconeEntrada', <><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5"/><path d="M5 20h14"/></>)
export const IconeExcluir = criarIcone('IconeExcluir', <><path d="M4.5 7h15"/><path d="M9.5 7V5.5A1.5 1.5 0 0 1 11 4h2a1.5 1.5 0 0 1 1.5 1.5V7"/><path d="M6.5 7l.8 11.6a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9L17.5 7"/><path d="M10.25 11v5M13.75 11v5"/></>)
export const IconeFaturas = criarIcone('IconeFaturas', <><path d="M7.5 3.5h9A2.5 2.5 0 0 1 19 6v14.5l-2.33-1.5-2.33 1.5-2.34-1.5-2.33 1.5-2.33-1.5L5 20.5V6a2.5 2.5 0 0 1 2.5-2.5z"/><path d="M8.75 8h6.5M8.75 11.5h6.5M8.75 15h3.75"/></>)
export const IconeFiltrar = criarIcone('IconeFiltrar', <><path d="M4 7h16M7 12h10M10 17h4"/></>)
export const IconeIdioma = criarIcone('IconeIdioma', <><circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="3.75" ry="8.5"/><path d="M3.5 12h17"/></>)
export const IconeInfo = criarIcone('IconeInfo', <><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="0.95" fill="currentColor" stroke="none"/></>)
export const IconeMais = criarIcone('IconeMais', <><circle cx="6" cy="12" r="1.25" fill="currentColor"/><circle cx="12" cy="12" r="1.25" fill="currentColor"/><circle cx="18" cy="12" r="1.25" fill="currentColor"/></>)
export const IconeMenuLateral = criarIcone('IconeMenuLateral', <><rect x="3.5" y="4" width="17" height="16" rx="3"/><path d="M9.5 4v16"/></>)
export const IconeMetas = criarIcone('IconeMetas', <><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="0.9" fill="currentColor"/></>)
export const IconeMostrar = criarIcone('IconeMostrar', <><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></>)
export const IconeNova = criarIcone('IconeNova', <><path d="M12 5v14M5 12h14"/></>)
export const IconeOcultar = criarIcone('IconeOcultar', <><path d="M9.8 5.8A10 10 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.2 7.4C3.9 9.1 2.5 12 2.5 12s3.5 6.5 9.5 6.5a9.6 9.6 0 0 0 4.8-1.3"/><path d="M4 4l16 16"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></>)
export const IconePainel = criarIcone('IconePainel', <><rect x="3.5" y="3.5" width="7.5" height="10" rx="2.5"/><rect x="13" y="3.5" width="7.5" height="6" rx="2"/><rect x="13" y="11.5" width="7.5" height="9" rx="2.5"/><rect x="3.5" y="15.5" width="7.5" height="5" rx="2"/></>)
export const IconePerfil = criarIcone('IconePerfil', <><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></>)
export const IconePeriodo = criarIcone('IconePeriodo', <><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></>)
export const IconeRecorrentes = criarIcone('IconeRecorrentes', <><path d="M19.5 9.5A8 8 0 0 0 5 8"/><path d="M5 4v4h4"/><path d="M4.5 14.5A8 8 0 0 0 19 16"/><path d="M19 20v-4h-4"/></>)
export const IconeReservas = criarIcone('IconeReservas', <><rect x="3.5" y="4.5" width="17" height="14" rx="3.5"/><circle cx="12" cy="11.5" r="3.5"/><path d="M7.5 18.5v2M16.5 18.5v2"/></>)
export const IconeSaida = criarIcone('IconeSaida', <><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5"/><path d="M5 20h14"/></>)
export const IconeSair = criarIcone('IconeSair', <><path d="M9.5 4.5H7A2.5 2.5 0 0 0 4.5 7v10A2.5 2.5 0 0 0 7 19.5h2.5"/><path d="M15 8l4 4-4 4M19 12H9.5"/></>)
export const IconeSeguranca = criarIcone('IconeSeguranca', <><rect x="4.5" y="10.5" width="15" height="10" rx="3"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2"/></>)
export const IconeTransacoes = criarIcone('IconeTransacoes', <><path d="M4 8.5h15M15.5 5l3.5 3.5-3.5 3.5"/><path d="M20 15.5H5M8.5 12L5 15.5 8.5 19"/></>)

// Entraram na v1.1 (2 dez. 2026)
export const IconeBanco = criarIcone('IconeBanco', <><path d="M4.5 9.5h15L12 4.5z"/><path d="M7 12.5v5M12 12.5v5M17 12.5v5M4.5 20h15"/></>)
export const IconeCarteira = criarIcone('IconeCarteira', <><rect x="3.5" y="5.5" width="17" height="14" rx="3"/><path d="M20.5 10h-4a2.5 2.5 0 0 0 0 5h4"/><circle cx="16.5" cy="12.5" r="0.9" fill="currentColor" stroke="none"/></>)
export const IconeCirculo = criarIcone('IconeCirculo', <><circle cx="12" cy="12" r="8.5"/></>)
export const IconeFechar = criarIcone('IconeFechar', <><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></>)
export const IconeImportar = criarIcone('IconeImportar', <><path d="M12 14.5v-10M8 8.5l4-4 4 4"/><path d="M4.5 14.5V17A2.5 2.5 0 0 0 7 19.5h10a2.5 2.5 0 0 0 2.5-2.5v-2.5"/></>)
export const IconeLua = criarIcone('IconeLua', <><path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z"/></>)
export const IconeMarcar = criarIcone('IconeMarcar', <><path d="M5.5 12.5l4 4 9-9"/></>)
export const IconeMenu = criarIcone('IconeMenu', <><path d="M4 7h16M4 12h16M4 17h16"/></>)
export const IconeSol = criarIcone('IconeSol', <><circle cx="12" cy="12" r="4"/><path d="M12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1"/></>)
export const IconeVoltar = criarIcone('IconeVoltar', <><path d="M14 7l-5 5 5 5"/></>)
