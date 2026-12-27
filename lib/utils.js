"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.countOnceListeners = exports.nullObj = void 0;
function nullObj() {
    var x = {};
    x.__proto__ = null;
    return x;
}
exports.nullObj = nullObj;
function countOnceListeners(listeners) {
    return typeof listeners === 'function' ? 1 : (listeners === null || listeners === void 0 ? void 0 : listeners.length) || 0;
}
exports.countOnceListeners = countOnceListeners;
//# sourceMappingURL=utils.js.map