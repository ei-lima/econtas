import { Low } from 'lowdb'
import { JSONFile } from 'lowdb/node'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

type Conta = {
    id: number
    descricao: string
    valor_default: number
    vencimento: string
}

type Lancamento = {
    id: number
    mes: string
    conta_id: number
    valor_pago: number
    data_pagamento: string
}

type Data = {
    contas: Conta[]
    lancamentos: Lancamento[]
}

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const file = join(__dirname, '../../db.json')
const adapter = new JSONFile<Data>(file)
const defaultData = { contas: [], lancamentos: [] }
const db = new Low<Data>(adapter, defaultData)

export async function initDB() {
    await db.read()
    db.data ||= defaultData
}

export default db
