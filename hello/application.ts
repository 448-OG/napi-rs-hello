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
}

/* EXPRESS OVERLOADS FROM 
export interface IRouterMatcher<
    T,
    Method extends "all" | "get" | "post" | "put" | "delete" | "patch" | "options" | "head" | "query" = any,
> {
    <
        Route extends string | RegExp,
        P = RouteParameters<Route>,
        ResBody = any,
        ReqBody = any,
        ReqQuery = ParsedQs,
        LocalsObj extends Record<string, any> = Record<string, any>,
    >(
        // (it's used as the default type parameter for P)
        path: Route,
        // (This generic is meant to be passed explicitly.)
        ...handlers: Array<RequestHandler<P, ResBody, ReqBody, ReqQuery, LocalsObj>>
    ): T;
    <
        Path extends string | RegExp,
        P = RouteParameters<Path>,
        ResBody = any,
        ReqBody = any,
        ReqQuery = ParsedQs,
        LocalsObj extends Record<string, any> = Record<string, any>,
    >(
        // (it's used as the default type parameter for P)
        path: Path,
        // (This generic is meant to be passed explicitly.)
        ...handlers: Array<RequestHandlerParams<P, ResBody, ReqBody, ReqQuery, LocalsObj>>
    ): T;
    <
        P = ParamsDictionary,
        ResBody = any,
        ReqBody = any,
        ReqQuery = ParsedQs,
        LocalsObj extends Record<string, any> = Record<string, any>,
    >(
        path: PathParams,
        // (This generic is meant to be passed explicitly.)
        ...handlers: Array<RequestHandler<P, ResBody, ReqBody, ReqQuery, LocalsObj>>
    ): T;
    <
        P = ParamsDictionary,
        ResBody = any,
        ReqBody = any,
        ReqQuery = ParsedQs,
        LocalsObj extends Record<string, any> = Record<string, any>,
    >(
        path: PathParams,
        // (This generic is meant to be passed explicitly.)
        ...handlers: Array<RequestHandlerParams<P, ResBody, ReqBody, ReqQuery, LocalsObj>>
    ): T;
    (path: PathParams, subApplication: Application): T;
}
*/

export class Application implements IRouterPartial {
  private native = new NativeApplication()

  //
  // Overload 1
  //

  get<
    Route extends string | RegExp,
    P = RouteParameters<Route>,
    ResBody = any,
    ReqBody = any,
    ReqQuery = ParsedQs,
    LocalsObj extends Record<string, any> = Record<string, any>,
  >(path: Route, ...handlers: Array<RequestHandler<P, ResBody, ReqBody, ReqQuery, LocalsObj>>): this

  //
  // Overload 2
  //

  get<
    Path extends string | RegExp,
    P = RouteParameters<Path>,
    ResBody = any,
    ReqBody = any,
    ReqQuery = ParsedQs,
    LocalsObj extends Record<string, any> = Record<string, any>,
  >(path: Path, ...handlers: Array<RequestHandlerParams<P, ResBody, ReqBody, ReqQuery, LocalsObj>>): this

  //
  // Overload 3
  //

  get<
    P = ParamsDictionary,
    ResBody = any,
    ReqBody = any,
    ReqQuery = ParsedQs,
    LocalsObj extends Record<string, any> = Record<string, any>,
  >(path: PathParams, ...handlers: Array<RequestHandler<P, ResBody, ReqBody, ReqQuery, LocalsObj>>): this

  //
  // Overload 4
  //

  get<
    P = ParamsDictionary,
    ResBody = any,
    ReqBody = any,
    ReqQuery = ParsedQs,
    LocalsObj extends Record<string, any> = Record<string, any>,
  >(path: PathParams, ...handlers: Array<RequestHandlerParams<P, ResBody, ReqBody, ReqQuery, LocalsObj>>): this

  //
  // Overload 5
  //

  get(path: PathParams, subApplication: Application): this

  //
  // Single implementation
  //

  get(path: any, ...args: any[]): this {
    if (args.length === 1 && args[0] instanceof Application) {
      this.native.get3(path, args[0].native)
      return this
    }

    if (path instanceof RegExp) {
      this.native.get1(path, args)
      return this
    }

    if (typeof path === 'string' && args.some(Array.isArray)) {
      this.native.get2(path, args)
      return this
    }

    if (typeof path === 'string' && args.length > 1) {
      this.native.get5(path, args)
      return this
    }

    this.native.get4(path, args)

    return this
  }
}
