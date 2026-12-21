'use strict'

/** @type {typeof import('@adonisjs/lucid/src/Lucid/Model')} */
const Model = use('Model')
const Database = use('Database')

class Cliente extends Model {

    static get table(){
        return 'clientes'
    }

    static async getClientesByName(search){
        return await Database
            .from('clientes')
            .where('nome', 'like', `%${search}%`)
    }

}

module.exports = Cliente
