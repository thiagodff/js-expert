const http = require('http')
const { once } = require('events')

const DEFAULT_USER = {
  username: 'thiago',
  password: 'admin',
}

const routes = {
  '/contact:get': (req, res) => {
    res.write('Contact us page') // escreve várias vezes na resposta
    return res.end()
  },
  // curl -i -X POST localhost:3000/signin --data '{"username": "Thiago", "password": "admin"}'
  '/signin:post': async (req, res) => {
    const data = JSON.parse(await once(req, 'data'))
    const toLowerCase = (value) => value.toString().toLowerCase()

    if (
      toLowerCase(data.username) !== toLowerCase(DEFAULT_USER.username) ||
      data.password !== DEFAULT_USER.password
    ) {
      res.writeHead(401)
      return res.end('Logging failed')
    }

    return res.end('Logging has succeeded')
  },
  default: (req, res) => {
    res.writeHead(404)
    return res.end('Route not found')
  }
}

function handler(req, res) {
  const { url, method } = req
  const routeKey = `${url.toLowerCase()}:${method.toLowerCase()}`
  const chosen = routes[routeKey] || routes.default

  return chosen(req, res)
}

const app = http.createServer(handler)
  .listen(3000, () => 
    console.log('🚀 Server is running on http://localhost:3000')
  )

module.exports = app
