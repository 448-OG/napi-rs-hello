import test from 'ava'
import { Application } from '../application.js'

const handler = (_req: any, _res: any, _next: any) => {}

test('dispatch: string path', (t) => {
  const app = new Application()

  t.notThrows(() => {
    app.get('/users', handler)
  })

  t.pass()
})

test('dispatch: RegExp path', (t) => {
  const app = new Application()

  t.notThrows(() => {
    app.get(/^\/users$/, handler)
  })

  t.pass()
})

test('dispatch: multiple handlers', (t) => {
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

test('dispatch: handler array', (t) => {
  const app = new Application()

  const handlers = [(_req: any, _res: any, next: any) => next(), (_req: any, _res: any, _next: any) => {}]

  t.notThrows(() => {
    app.get('/users', handlers)
  })

  t.pass()
})

test('dispatch: sub application', (t) => {
  const app = new Application()
  const child = new Application()

  t.notThrows(() => {
    const applicationResponse = app.get('/api', child)

    console.log('Return type from FFI: ', applicationResponse)
  })

  t.pass()
})

test('dispatch: mixed handler params', (t) => {
  const app = new Application()

  const h1 = (_req: any, _res: any, next: any) => next()
  const h2 = (_req: any, _res: any, _next: any) => {}

  t.notThrows(() => {
    app.get('/users', h1, [h2])
  })

  t.pass()
})
