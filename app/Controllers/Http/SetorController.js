'use strict'

const Setor = use('App/Models/Setor')
const Database = use('Database')

class SetorController {

    async index(){
        return await Setor
            .query()
            .orderBy('descricao', 'asc')
            .fetch()
    }

    async show({ params }){
        return await Setor.findOrFail(params.id)
    }

    async store({ request, response }){
        const descricao = (request.input('descricao') || '').trim()

        if(!descricao){
            return response.status(422).send({
                success: false,
                message: 'A descrição do setor é obrigatória.'
            })
        }

        const existente = await Database
            .from('setores')
            .whereRaw('LOWER(descricao) = ?', [descricao.toLowerCase()])
            .first()

        if(existente){
            return response.status(409).send({
                success: false,
                message: 'Já existe um setor com essa descrição.'
            })
        }

        return await Setor.create({ descricao })
    }

    async update({ params, request, response }){
        const setor = await Setor.findOrFail(params.id)
        const descricao = (request.input('descricao') || '').trim()

        if(!descricao){
            return response.status(422).send({
                success: false,
                message: 'A descrição do setor é obrigatória.'
            })
        }

        const existente = await Database
            .from('setores')
            .whereRaw('LOWER(descricao) = ?', [descricao.toLowerCase()])
            .whereNot('id', params.id)
            .first()

        if(existente){
            return response.status(409).send({
                success: false,
                message: 'Já existe outro setor com essa descrição.'
            })
        }

        setor.merge({ descricao })
        await setor.save()

        return setor
    }

    async destroy({ params, response }){
        const setor = await Setor.findOrFail(params.id)

        const produtoVinculado = await Database
            .from('produtos')
            .where('id_setor', params.id)
            .first()

        if(produtoVinculado){
            return response.status(409).send({
                success: false,
                message: 'Este setor possui produtos vinculados. Transfira os produtos para outro setor antes de excluí-lo.'
            })
        }

        await setor.delete()

        return { success: true }
    }

}

module.exports = SetorController