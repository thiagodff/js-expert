const assert = require('assert')

// -- keys
// podemos verificar se uma chave é única a nível de referência de memória
const uniqueKey = Symbol('userName')
const user = {}

user['userName'] = 'thiago'
// se é um método privado, o meta-dado que está sendo adicionado no objeto, se a gente não exportar o symbol, não conseguimos acessar o valor
user[uniqueKey] = 'symbol'

// console.log('user.userName', user.userName)
// // sempre único em nível de endereço de memória
// console.log('user[uniqueKey]', user[Symbol('userName')]) // undefined
// console.log('user[uniqueKey]', user[uniqueKey]) // symbol

assert.deepStrictEqual(user.userName, 'thiago')
assert.deepStrictEqual(user[uniqueKey], 'symbol')
// sempre único em nível de endereço de memória
assert.deepStrictEqual(user[Symbol('userName')], undefined)

// retorna todos os symbols do do objeto
// é dificil de pegar, mas o valor salvo não é secreto!
// console.log('symbols', Object.getOwnPropertySymbols(user))
assert.deepStrictEqual(Object.getOwnPropertySymbols(user)[0], uniqueKey)

// byPass - má prática (nem tem no codebase do node)
user[Symbol.for('password')] = 123
assert.deepStrictEqual(user[Symbol.for('password')], 123)
// --- keys

// Well Know Symbols
const obj = {
  // iterators
  // é o que o * faz por debaixo dos panos
  [Symbol.iterator]: () => ({
    items: ['c', 'b', 'a'],
    next() {
      return {
        done: this.items.length === 0,
        // remove o último e retorna
        value: this.items.pop()
      }
    }
  }),
}

// for (const item of obj) {
//   console.log('item', item)
// }

assert.deepStrictEqual([...obj], ['a', 'b', 'c'])

const kItems = Symbol('kItems')
class MyDate {
  constructor(...args) {
    // dessa forma estamos criado propriedades privadas
    // quem quiser acessar de fora vai precisar ser por uma propriedade da classe
    this[kItems] = args.map(arg => new Date(...arg))
  }

  [Symbol.toPrimitive](coercionType) {
    if (coercionType !== 'string') throw new TypeError()

      const itens = this[kItems]
                      .map(item => 
                        new Intl
                          .DateTimeFormat('pt-BR', { month: 'long', day: '2-digit', year: 'numeric'})
                          .format(item)
                      )
      return new Intl.ListFormat('pt-BR', { style: 'long', type: 'conjunction' }).format(itens)
  }

  *[Symbol.iterator]() {
    for (const item of this[kItems]) {
      yield item
    }
  }

  get [Symbol.toStringTag]() {
    return 'MyDate'
  }
}

const myDate = new MyDate(
  [2020, 3, 1],
  [2019, 2, 2],
)

const expectedDates = [
  new Date(2020, 3, 1),
  new Date(2019, 2, 2),
]

assert.deepStrictEqual(Object.prototype.toString.call(myDate), '[object MyDate]')
assert.throws(() => myDate + 1, TypeError)

// coercao explicita para chamar o toPrimitive
assert.deepStrictEqual(String(myDate), '01 de abril de 2020 e 02 de março de 2019')

// implementar o iterator, a principio não é iterável pois não tem o Symbol.iterator (tem que lembrar de usar o * para fazer o generator e usar o yield)
assert.deepStrictEqual([...myDate], expectedDates)
