'use strict'

const Produto = use('App/Models/Produto')
const Database = use('Database')

function converterNumero(valor){
    if(valor === null || valor === undefined || String(valor).trim() === '') return NaN
    const texto = String(valor).trim().replace(/\s/g, '')
    const normalizado = texto.includes(',') ? texto.replace(/\./g, '').replace(',', '.') : texto
    return Number(normalizado)
}

async function validarDados(request, response){
    const descricao = String(request.input('descricao') || '').trim()
    const custo = converterNumero(request.input('preco_custo'))
    const venda = converterNumero(request.input('preco_venda'))
    const estoqueBruto = request.input('quantidade_estoque')
    const estoque = Number(estoqueBruto)
    const idSetor = Number(request.input('id_setor'))

    if(!descricao) return response.status(422).send({ success:false, message:'A descrição do produto é obrigatória.' })
    if(request.input('preco_custo') === undefined || request.input('preco_custo') === '' || !Number.isFinite(custo) || custo < 0){
        return response.status(422).send({ success:false, message:'Informe um preço de custo válido, maior ou igual a zero.' })
    }
    if(request.input('preco_venda') === undefined || request.input('preco_venda') === '' || !Number.isFinite(venda) || venda < 0){
        return response.status(422).send({ success:false, message:'Informe um preço de venda válido, maior ou igual a zero.' })
    }
    if(estoqueBruto === undefined || estoqueBruto === '' || !Number.isInteger(estoque) || estoque < 0){
        return response.status(422).send({ success:false, message:'Informe uma quantidade em estoque válida: um número inteiro maior ou igual a zero.' })
    }
    if(!Number.isInteger(idSetor) || idSetor <= 0){
        return response.status(422).send({ success:false, message:'Selecione um setor válido para o produto.' })
    }

    const setor = await Database.from('setores').where('id', idSetor).first()
    if(!setor){
        return response.status(422).send({ success:false, message:'O setor selecionado não foi encontrado. Escolha um setor existente.' })
    }

    const lucro = custo > 0 ? ((venda - custo) / custo) * 100 : 0
    return {
        descricao,
        preco_custo: custo.toFixed(2),
        preco_venda: venda.toFixed(2),
        porcentagem_lucro: lucro.toFixed(2),
        quantidade_estoque: estoque,
        id_setor: idSetor
    }
}

class ProdutoController {
    async index(){
        return await Produto.all()
    }

    async show({ params }){
        return await Produto.findOrFail(params.id)
    }

    async store({ request, response }){
        const data = await validarDados(request, response)
        if(!data || !data.descricao) return data
        return await Produto.create(data)
    }

    async update({ params, request, response }){
        const produto = await Produto.findOrFail(params.id)
        const data = await validarDados(request, response)
        if(!data || !data.descricao) return data
        produto.merge(data)
        await produto.save()
        return produto
    }

    async destroy({ params }){
        const produto = await Produto.findOrFail(params.id)
        return await produto.delete()
    }
}

module.exports = ProdutoController
