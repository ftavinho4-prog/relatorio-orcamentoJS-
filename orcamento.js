// PARTE 1: DEFINIÇÃO DE DADOS DO PROJETO

const nomeCliente = "Padaria Central";
const tipoProjeto = "E-COMMERCE";
const horasEstimadas = 40;
const valorHora = 75.00;
const taxaServidor = 150.00;
const clienteParceiro = true;
const prazoUrgente = false;
const codigoCupom = "100";


// PARTE 2: CÁLCULO DO CUSTO BRUTO

function calcularCustoBruto(horas, valorHora, taxaServidor = 120.00) {
    const custoMaoDeObra = horas * valorHora;
    const custoTotal = custoMaoDeObra + taxaServidor;

    return custoTotal;
}

const custoBruto = calcularCustoBruto(
    horasEstimadas,
    valorHora,
    taxaServidor
);


// PARTE 3: CLASSIFICAÇÃO DO PORTE DO PROJETO

function classificarPorteProjeto(horas) {

    if (horas <= 20) {
        return "PORTE PEQUENO";

    } else if (horas <= 50) {
        return "PORTE MÉDIO";

    } else {
        return "PORTE GRANDE";
    }
}

const porteProjeto = classificarPorteProjeto(horasEstimadas);


// PARTE 4: AVALIAÇÃO DE DESCONTO

function calcularDesconto(valorBruto, eParceiro, codigoCupom) {

    const cupomValido = codigoCupom === 100;

    let percentualDesconto = 0;

    if (eParceiro === true && cupomValido === true) {
        percentualDesconto = 0.15;

    } else if (eParceiro === true) {
        percentualDesconto = 0.10;

    } else {
        percentualDesconto = 0;
    }

    return valorBruto * percentualDesconto;
}

const valorDesconto = calcularDesconto(
    custoBruto,
    clienteParceiro,
    codigoCupom
);


// PARTE 5: TAXA DE URGÊNCIA

function calcularTaxaUrgencia(valorBruto, prazoUrgente) {

    if (prazoUrgente === true) {
        return valorBruto * 0.20;
    } else {
        return 0;
    }
}

const adicionalUrgencia = calcularTaxaUrgencia(
    custoBruto,
    prazoUrgente
);


// PARTE 6: RELATÓRIO COM FUNÇÃO ANÔNIMA

const gerarRelatorioProposta = function(
    cliente,
    tipo,
    porte,
    bruto,
    desconto,
    urgencia,
    valorFinal
) {

    console.log(`
==================================================
           PROPOSTA COMERCIAL • TECHSOLUTIONS
==================================================
Cliente: ${cliente}
Serviço: ${tipo} | Classificação: ${porte}
--------------------------------------------------
Valor Bruto dos Serviços:    R$ ${bruto.toFixed(2)}
Desconto Comercial Aplicado: R$ ${desconto.toFixed(2)}
Taxa Adicional de Urgência:  R$ ${urgencia.toFixed(2)}
--------------------------------------------------
VALOR TOTAL DA PROPOSTA:     R$ ${valorFinal.toFixed(2)}
==================================================
    `);
};


// PARTE 7: EXECUÇÃO PRINCIPAL

const valorFinal = custoBruto - valorDesconto + adicionalUrgencia;

gerarRelatorioProposta(
    nomeCliente,
    tipoProjeto,
    porteProjeto,
    custoBruto,
    valorDesconto,
    adicionalUrgencia,
    valorFinal
);