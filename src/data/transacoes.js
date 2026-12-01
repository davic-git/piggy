// Valores na menor unidade monetaria. Taxas do Figma sao demonstrativas.
const registros = [
  ['t01','iFood','saida',5890,'BRL','nubank','Delivery','11T09:12','importada','Crédito'],
  ['t02','Pix recebido de Ana Souza','entrada',15000,'BRL','inter','Reembolso','11T08:40','importada','Pix'],
  ['t03','Spotify Premium','saida',1099,'USD','nubank','Assinaturas','11T06:03','importada','Pendente',5.42],
  ['t04','Uber','saida',2340,'BRL','nubank','Transporte','10T19:05','importada','Crédito'],
  ['t07','Supermercado Guanabara','saida',21275,'BRL','inter','Mercado','10T12:30','importada','Débito'],
  ['t08','Para a reserva Viagem','transferencia',30000,'BRL','inter','Transferência','10T08:00','manual','Entre suas contas',1,'reservas'],
  ['t05','Uber · Londres','saida',3200,'GBP','wise-gbp','Transporte','09T22:41','manual','Conta em libras',7.14],
  ['t09','Pret A Manger · Londres','saida',845,'GBP','wise-gbp','Restaurantes','09T13:15','manual','Conta em libras',7.14],
  ['t10','Notebook Dell','saida',65000,'BRL','nubank','Compras','08T09:30','importada','Parcela 3/10'],
  ['t11','Estorno · Amazon','estorno',8990,'BRL','nubank','Compras','08T09:28','importada','Estorno da compra de 2 nov.'],
  ['t12','Câmbio para a conta em dólar','transferencia',108400,'BRL','inter','Transferência','08T08:15','manual','Entrou US$ 200,00',1,'wise-usd'],
  ['t13','Nintendo eShop · Japão','saida',4800,'JPY','nubank','Lazer','07T21:02','importada','Aguardando fatura',0.0362],
  ['t14','Freeshop Rivera · Uruguai','saida',125000,'UYU','nubank','Compras','07T16:40','importada','Aguardando fatura',0.135],
  ['t15','Posto Shell','saida',18000,'BRL','nubank','Transporte','06T18:22','importada','Crédito'],
  ['t16','Farmácia Pague Menos','saida',4630,'BRL','inter','Saúde','06T11:05','importada','Débito'],
  ['t06','Salário','entrada',680000,'BRL','inter','Renda','06T10:00','importada',''],
]
export const transacoes = registros.map(([id,descricao,tipo,valor,moeda,contaId,categoria,dia,origem,detalhe,cotacao=1,destinoId=null]) => ({
  id, descricao, tipo, valor, moeda, contaId, categoria, data: `2026-11-${dia}:00`, origem, detalhe, cotacao, destinoId,
  fonteCotacao: moeda === 'BRL' ? 'BRL' : 'Demonstração Figma', dataCotacao: `2026-11-${dia.slice(0,2)}`, observacao: '',
}))
