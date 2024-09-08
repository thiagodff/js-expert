const { deepStrictEqual } = require('assert')

let counter = 0
let counter2 = counter
counter2++

// tipo primitivo gera uma cópia em memória
deepStrictEqual(counter, 0)
deepStrictEqual(counter2, 1)

const item1 = { counter: 0 }
const item2 = item1

// tipo de referência, copia o endereço em memória e aponta par ao mesmo lugar
item2.counter++
deepStrictEqual(item1, { counter: 1 })
item1.counter++
deepStrictEqual(item2, { counter: 2 })
