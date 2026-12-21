'use strict'

const Cliente = use('App/Models/Cliente')

class ClienteController {

    async index(){
        return await Cliente.all()
    }

    async show({ params }){
        return await Cliente.findOrFail(params.id)
    }

    async store({ request }){
        const data = request.only([
            'nome',
            'cpf',
            'endereco',
            'telefone',
            'email',
            'limite',
            'ativo'
        ])

        return await Cliente.create(data)
    }

    async update({ params, request }){
        const cliente = await Cliente.findOrFail(params.id)

        const data = request.only([
            'nome',
            'cpf',
            'endereco',
            'telefone',
            'email',
            'limite',
            'ativo'
        ])

        cliente.merge(data)

        await cliente.save()

        return cliente
    }

    async destroy({ params }){
        const cliente = await Cliente.findOrFail(params.id)

        await cliente.delete()

        return { success: true }
    }

    async getClientesByName({ request }){
        const nome = (request.input('nome') || '').trim()

        if (!nome){
            return []
        }

        return await Cliente.getClientesByName(nome)
    }

}

module.exports = ClienteController
