"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Application = void 0;
const index_1 = require("./index");
class Application {
    native = new index_1.Application();
    get(path, ...args) {
        return this.route('GET', path, args);
    }
    post(path, ...args) {
        return this.route('POST', path, args);
    }
    route(method, path, args) {
        if (args.length === 1 && args[0] instanceof Application) {
            this.native.withApplication(path, args[0].native);
            return this;
        }
        const handlers = args.flat(Infinity);
        if (!handlers.every((h) => typeof h === 'function')) {
            throw new TypeError(`Unsupported arguments passed to Application.${method.toLowerCase()}()`);
        }
        this.native.withFunctionHandlers(method, path, handlers);
        return this;
    }
}
exports.Application = Application;
