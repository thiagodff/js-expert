'use strict'

const { watch, promises: { readFile } } = require('fs')

class File {
  watch(event, filename) {
    console.log('this', this)
    // usar o arguments é uma má prática pois você perde o controle do que estão passando para sua variável
    console.log('arguments', Array.prototype.slice.call(arguments))
    this.showContent(filename)
  }

  async showContent(filename) {
    console.log((await readFile(filename)).toString())
  }
}

const file = new File()
// dessa forma, ele ignora o 'this' da classe File
// herda o this do watch
// watch(__filename, file.watch)

// alternativa para nao herdar o this da funcao
// mas fica feio!
// watch(__filename, (event, filename) => file.watch(event, filename))

// podemos deixar explicito qual é o contexto que a função deve seguir
// o bind vai substituir o contexto da função para quando ela for chamada, ai o bind retorna uma nova funcao
// sempre que for delegar uma função para que outra execute, sempre passe o .bind para garantir que o contexto seja la dentro
// o bind retorna uma função com o 'this' que se mantém de file, ignorando o watch
// watch(__filename, file.watch.bind(file))

// para definir o contexto de um método podemos utilizar o .call e o .apply
// primeiro argumento é o this (o contexto que ele tem), já os próximos são os argumentos que a função espera
// o apply faz a msm coisa mas recebe um array de argumento
file.watch.call({ showContent: () => console.log('call: hey sinon!') }, null, __filename)
file.watch.apply({ showContent: () => console.log('call: hey sinon!') }, [null, __filename])

// precisou delegar uma função que será executada no futuro, lembra sempre de atualizar o contexto this usando a função bind
