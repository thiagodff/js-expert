const assert = require('assert')

function* calculation(arg1, arg2) {
  yield arg1 * arg2
}

function* main() {
  yield 'Hello'
  yield 'World'
  // yield* delega a execução para outro generator, colocar o * significa que queremos que seja executado
  // se não colocar o *, ele vai retornar a função para ser executada posteriormente
  yield* calculation(20, 10)
}

const generator = main()

assert.deepStrictEqual(generator.next(), { value: 'Hello', done: false })
assert.deepStrictEqual(generator.next(), { value: 'World', done: false })
assert.deepStrictEqual(generator.next(), { value: 200, done: false })
assert.deepStrictEqual(generator.next(), { value: undefined, done: true })

assert.deepStrictEqual(Array.from(main()), ['Hello', 'World', 200])
assert.deepStrictEqual([...main()], ['Hello', 'World', 200])

// ---- async iterators
const { readFile, stat, readdir } = require('fs/promises')

function* promisified() {
  yield readFile(__filename)
  yield Promise.resolve('Hey Raora')
}


async function* systemInfo() {
  const file = await readFile(__filename)
  yield { file: file.toString() }

  const { size } = await stat(__filename)
  yield { size }

  const dir = await readdir(__dirname)
  yield { dir }
}

// Promise.all([...promisified()]).then(result => {
//   console.log('promisified', result.toString())
// })
//
// ;(async () => {
//   for await (const item of promisified()) {
//     console.log('for await', item.toString())
//   }
// })()

;(async () => {
  for await (const item of systemInfo()) {
    console.log('systemInfo', item)
  }
})()