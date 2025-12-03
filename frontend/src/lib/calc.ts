export function calcularDepreciacaoMensal(
  valorAquisicao: number,
  valorResidual: number,
  vidaUtilMeses: number
): number {
  if (vidaUtilMeses <= 0) return 0;
  const valorDepreciavel = valorAquisicao - valorResidual;
  return valorDepreciavel / vidaUtilMeses;
}

export function calcularDepreciacaoAcumulada(
  valorAquisicao: number,
  valorResidual: number,
  vidaUtilMeses: number,
  mesesDecorridos: number
): number {
  const depreciacaoMensal = calcularDepreciacaoMensal(valorAquisicao, valorResidual, vidaUtilMeses);
  return Math.min(depreciacaoMensal * mesesDecorridos, valorAquisicao - valorResidual);
}

export function calcularValorContabil(
  valorAquisicao: number,
  valorResidual: number,
  vidaUtilMeses: number,
  mesesDecorridos: number
): number {
  const depreciacaoAcumulada = calcularDepreciacaoAcumulada(
    valorAquisicao,
    valorResidual,
    vidaUtilMeses,
    mesesDecorridos
  );
  return valorAquisicao - depreciacaoAcumulada;
}

export function mesesEntreDatas(dataInicio: Date, dataFim: Date): number {
  const diffTime = Math.abs(dataFim.getTime() - dataInicio.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.floor(diffDays / 30);
}

