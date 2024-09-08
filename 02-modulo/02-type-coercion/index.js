true + 2 // 3
true - 2 // -1
'21' + true // '21true'
'21' - true // 20
9999999999999999 // 10000000000000000 (16 números 9)
0.1 + 0.2 // 0.30000000000000004 (if === 0.3 -> false)
3 > 1 // true
2 > 1 // true
3 > 2 > 1 // false
3 > 2 >= 1 // true
'21' - - 1 // 22
'1' == 1 // true (compara apenas o valor, faz coerção implicita)
'1' === 1 // false
"B" + "a" + +"a" + "a" // BaNaNa

// ---- Coerção Explícita ---------------------------------
Number('1') // 1
String(123) // '123'
console.assert(String(123) === '123', 'coerção explicita para string')
console.assert(123 + 'a' === '123a', 'coerção implicita para string')

console.assert(('hello' || 123) === 'hello', '|| returns the first element when both are true')
console.assert(('hello' && 123) === 123, '&& returns the last element when both are true')

// --------------------------------------------------------
const item = {
  name: 'Thiago',
  age: 26,
  // string: 1 se não for primitivo, chama o valueOf
  toString() {
    return `Name: ${this.name}, Age: ${this.age}`
  },
  // number: 1 se não for primitivo, chama o toString
  valueOf() {
    return { userAge: this.age }
  },
  // tem prioridade e ignora totalmente o toString e valueOf
  [Symbol.toPrimitive](coercionType) {
    console.log('trying to convert to', coercionType)
    const types = {
      string: JSON.stringify(this),
      number: this.age,
    }

    return types[coercionType] || types.string
  }
}

// antes do toPrimitive()
// console.log('try number and concat:', item + 0)
// console.log('try convert to number:', Number(item))
// console.log('try concat string:', ''.concat(item))

// com toPrimitive()
// console.log('String:', String(item))
// console.log('Number:', Number(item))
// chama a conversão default (boolean)
// console.log('Date:', new Date(item))

console.assert(item + 0 === '{"name":"Thiago","age":26}0')
console.assert(!!item) // true

// console.log('string.concat:', 'oba'.concat(item))
console.assert('oba'.concat(item) === 'oba{"name":"Thiago","age":26}')

// console.log('implicit + explicit coercion:', item == String(item))
console.assert(item == String(item))

const item2 = {
  ...item,
  name: 'Antonio',
  age: 24,
}
console.assert(item2.name === 'Antonio')