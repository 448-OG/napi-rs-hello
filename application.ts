import type {
  IRouterMatcher,
  RequestHandler,
  RequestHandlerParams,
  ParamsDictionary,
  PathParams,
  RouteParameters,
} from 'express-serve-static-core'

import type { ParsedQs } from 'qs'

import { Application as NativeApplication } from './index'

export type IRouterPartial = {
  get: IRouterMatcher<IRouterPartial, 'get'>
  post: IRouterMatcher<IRouterPartial, 'post'>
}

export class Application implements IRouterPartial {
  private native = new NativeApplication()

  get<
    Route extends string | RegExp,
    P = RouteParameters<Route>,
    ResBody = any,
    ReqBody = any,
    ReqQuery = ParsedQs,
    LocalsObj extends Record<string, any> = Record<string, any>,
  >(path: Route, ...handlers: Array<RequestHandler<P, ResBody, ReqBody, ReqQuery, LocalsObj>>): this

  get<
    Path extends string | RegExp,
    P = RouteParameters<Path>,
    ResBody = any,
    ReqBody = any,
    ReqQuery = ParsedQs,
    LocalsObj extends Record<string, any> = Record<string, any>,
  >(path: Path, ...handlers: Array<RequestHandlerParams<P, ResBody, ReqBody, ReqQuery, LocalsObj>>): this

  get<
    P = ParamsDictionary,
    ResBody = any,
    ReqBody = any,
    ReqQuery = ParsedQs,
    LocalsObj extends Record<string, any> = Record<string, any>,
  >(path: PathParams, ...handlers: Array<RequestHandler<P, ResBody, ReqBody, ReqQuery, LocalsObj>>): this

  get<
    P = ParamsDictionary,
    ResBody = any,
    ReqBody = any,
    ReqQuery = ParsedQs,
    LocalsObj extends Record<string, any> = Record<string, any>,
  >(path: PathParams, ...handlers: Array<RequestHandlerParams<P, ResBody, ReqBody, ReqQuery, LocalsObj>>): this

  get(path: PathParams, subApplication: Application): this

  get(path: any, ...args: any[]): this {
    return this.route('GET', path, args)
  }

  post<
    Route extends string | RegExp,
    P = RouteParameters<Route>,
    ResBody = any,
    ReqBody = any,
    ReqQuery = ParsedQs,
    LocalsObj extends Record<string, any> = Record<string, any>,
  >(path: Route, ...handlers: Array<RequestHandler<P, ResBody, ReqBody, ReqQuery, LocalsObj>>): this

  post<
    Path extends string | RegExp,
    P = RouteParameters<Path>,
    ResBody = any,
    ReqBody = any,
    ReqQuery = ParsedQs,
    LocalsObj extends Record<string, any> = Record<string, any>,
  >(path: Path, ...handlers: Array<RequestHandlerParams<P, ResBody, ReqBody, ReqQuery, LocalsObj>>): this

  post<
    P = ParamsDictionary,
    ResBody = any,
    ReqBody = any,
    ReqQuery = ParsedQs,
    LocalsObj extends Record<string, any> = Record<string, any>,
  >(path: PathParams, ...handlers: Array<RequestHandler<P, ResBody, ReqBody, ReqQuery, LocalsObj>>): this

  post<
    P = ParamsDictionary,
    ResBody = any,
    ReqBody = any,
    ReqQuery = ParsedQs,
    LocalsObj extends Record<string, any> = Record<string, any>,
  >(path: PathParams, ...handlers: Array<RequestHandlerParams<P, ResBody, ReqBody, ReqQuery, LocalsObj>>): this

  post(path: PathParams, subApplication: Application): this

  post(path: any, ...args: any[]): this {
    return this.route('POST', path, args)
  }

  private route(method: string, path: any, args: any[]): this {
    if (args.length === 1 && args[0] instanceof Application) {
      this.native.withApplication(path, args[0].native)
      return this
    }

    const handlers = args.flat(Infinity)

    if (!handlers.every((h: any) => typeof h === 'function')) {
      throw new TypeError(`Unsupported arguments passed to Application.${method.toLowerCase()}()`)
    }

    this.native.withFunctionHandlers(method, path, handlers)

    return this
  }
}
