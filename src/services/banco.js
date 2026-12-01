const URL_BANCOS =
  'https://brasilapi.com.br/api/banks/v1'

export async function buscarBancos() {

  const resposta = await fetch(URL_BANCOS)

  if (!resposta.ok) {
    throw new Error(
      'Não foi possível consultar os bancos.'
    )
  }

  const bancos = await resposta.json()

  return bancos
}
