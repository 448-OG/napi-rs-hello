"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application = void 0;
const index_1 = require("./index");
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
class Application {
    native = new index_1.Application();
    //
    // Single implementation
    //
    get(path, ...args) {
        if (args.length === 1 && args[0] instanceof Application) {
            this.native.get3(path, args[0].native);
            return this;
        }
        if (path instanceof RegExp) {
            this.native.get1(path, args);
            return this;
        }
        if (typeof path === 'string' && args.some(Array.isArray)) {
            this.native.get2(path, args);
            return this;
        }
        if (typeof path === 'string' && args.length > 1) {
            this.native.get5(path, args);
            return this;
        }
        this.native.get4(path, args);
        return this;
    }
}
exports.Application = Application;
