const { describe, it, after, before } = require('mocha')
const supertest = require('supertest')
const assert = require('assert')


describe('API Suite Test', () => {
  let app;

  before((done) => {
    app = require('./api')
    app.once('listening', done)
  })

  after((done) => {
    app.close(done)
  })

  describe('/contact', () => {
    it('should request the contact route and return HTTP Status 200', async () => {
      const response = await supertest(app)
        .get('/contact')
        .expect(200)

        assert.strictEqual(response.text, 'Contact us page')
    })
  })

  describe('/signin', () => {
    it('should request the login route and return HTTP Status 200', async () => {
      const response = await supertest(app)
        .post('/signin')
        .send({ username: 'thiago', password: 'admin' })
        .expect(200)

        assert.strictEqual(response.text, 'Logging has succeeded')
    })

    it('should request the login route and return HTTP Status 401', async () => {
      const response = await supertest(app)
        .post('/signin')
        .send({ username: 'alex', password: 'admin' })
        .expect(401)

      assert.ok(response.unauthorized)
      assert.strictEqual(response.text, 'Logging failed')
    })
  })

  describe('/not-exist', () => {
    it('should request the non exist route and return HTTP Status 404', async () => {
      const response = await supertest(app)
        .get('/not-exist')
        .expect(404)

        assert.strictEqual(response.text, 'Route not found')
    })
  })
})
