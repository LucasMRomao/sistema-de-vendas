'use strict'

/** @type {import('@adonisjs/lucid/src/Schema')} */
const Schema = use('Schema')

class AlterarIdSetorProdutosSchema extends Schema {
  up () {
    this.table('produtos', (table) => {
      // Converte para INT UNSIGNED e torna obrigatório.
      table.integer('id_setor')
        .unsigned()
        .notNullable()
        .alter()

      // Cria o relacionamento com setores.
      table.foreign('id_setor')
        .references('id')
        .inTable('setores')
        .onDelete('RESTRICT')
        .onUpdate('RESTRICT')
    })
  }

  down () {
    this.table('produtos', (table) => {
      // Remove a chave estrangeira.
      table.dropForeign('id_setor')

      // Retorna à estrutura anterior:
      // INT com sinal e permitindo NULL.
      table.integer('id_setor')
        .nullable()
        .alter()
    })
  }
}

module.exports = AlterarIdSetorProdutosSchema