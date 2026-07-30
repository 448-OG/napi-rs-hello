import test from 'ava'
import { Application } from '../application.js'

const handler = (_req: any, _res: any, _next: any) => {}

test('GET: string path', (t) => {
  const app = new Application()

  t.notThrows(() => {
    app.get('/users', handler)
  })

  t.pass()
})

test('GET: RegExp path', (t) => {
  const app = new Application()

  t.notThrows(() => {
    app.get(/^\/users$/, handler)
  })

  t.pass()
})

test('GET: multiple handlers', (t) => {
  const app = new Application()

  t.notThrows(() => {
    app.get(
      '/users',
      (_req: any, _res: any, next: any) => next(),
      (_req: any, _res: any, _next: any) => {},
    )
  })

  t.pass()
})

test('GET: handler array', (t) => {
  const app = new Application()

  const handlers = [(_req: any, _res: any, next: any) => next(), (_req: any, _res: any, _next: any) => {}]

  t.notThrows(() => {
    app.get('/users', handlers)
  })

  t.pass()
})

test('GET: sub application', (t) => {
  const app = new Application()
  const child = new Application()

  t.notThrows(() => {
    const response = app.get('/api', child)

    console.log('GET returned:', response)
  })

  t.pass()
})

test('GET: mixed handler params', (t) => {
  const app = new Application()

  const h1 = (_req: any, _res: any, next: any) => next()
  const h2 = (_req: any, _res: any, _next: any) => {}

  t.notThrows(() => {
    app.get('/users', h1, [h2])
  })

  t.pass()
})

test('POST: string path', (t) => {
  const app = new Application()

  t.notThrows(() => {
    app.post('/users', handler)
  })

  t.pass()
})

test('POST: RegExp path', (t) => {
  const app = new Application()

  t.notThrows(() => {
    app.post(/^\/users$/, handler)
  })

  t.pass()
})

test('POST: multiple handlers', (t) => {
  const app = new Application()

  t.notThrows(() => {
    app.post(
      '/users',
      (_req: any, _res: any, next: any) => next(),
      (_req: any, _res: any, _next: any) => {},
    )
  })

  t.pass()
})

test('POST: handler array', (t) => {
  const app = new Application()

  const handlers = [(_req: any, _res: any, next: any) => next(), (_req: any, _res: any, _next: any) => {}]

  t.notThrows(() => {
    app.post('/users', handlers)
  })

  t.pass()
})

test('POST: sub application', (t) => {
  const app = new Application()
  const child = new Application()

  t.notThrows(() => {
    const response = app.post('/api', child)

    console.log('POST returned:', response)
  })

  t.pass()
})

test('POST: mixed handler params', (t) => {
  const app = new Application()

  const h1 = (_req: any, _res: any, next: any) => next()
  const h2 = (_req: any, _res: any, _next: any) => {}

  t.notThrows(() => {
    app.post('/users', h1, [h2])
  })

  t.pass()
})
