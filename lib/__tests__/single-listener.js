"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var __1 = require("..");
var ee_safe_1 = require("../ee-safe");
var task_collection_1 = require("../task-collection");
var _loop_1 = function (Emitter) {
    describe(Emitter === __1.EventEmitter ? 'EventEmitter' : 'safe EventEmitter', function () {
        it('prepends before a single existing listener', function () {
            var emitter = new Emitter();
            var order = [];
            emitter.on('ready', function () { order.push('first'); });
            emitter.prependListener('ready', function () { order.push('prepended'); });
            emitter.emit('ready');
            expect(order).toEqual(['prepended', 'first']);
        });
        it('reports a zero-argument once listener until it fires', function () {
            var emitter = new Emitter();
            emitter.once('ready', function () { });
            expect(emitter.eventNames()).toEqual(['ready']);
            expect(emitter.listenerCount('ready')).toBe(1);
            emitter.emit('ready');
            expect(emitter.eventNames()).toEqual([]);
            expect(emitter.listenerCount('ready')).toBe(0);
        });
        it('counts listeners independently of their parameter count', function () {
            var emitter = new Emitter();
            var event = Symbol('ready');
            emitter.once(event, function () { });
            expect(emitter.eventNames()).toEqual([event]);
            emitter.once('ready', function (a, b) { });
            expect(emitter.listenerCount('ready')).toBe(1);
            emitter.on('ready', function () { });
            expect(emitter.listenerCount('ready')).toBe(2);
            expect(emitter.eventNames()).toEqual(['ready', event]);
        });
    });
};
for (var _i = 0, _a = [__1.EventEmitter, ee_safe_1.EventEmitter]; _i < _a.length; _i++) {
    var Emitter = _a[_i];
    _loop_1(Emitter);
}
it('respects the insertion index without automatic rebuilding', function () {
    var first = function () { };
    var second = function () { };
    var tasks = new task_collection_1.TaskCollection(0, false, second);
    tasks.insert(0, first);
    expect(tasks.tasksAsArray()).toEqual([first, second]);
    var appended = new task_collection_1.TaskCollection(0, false, first);
    appended.insert(1, second);
    expect(appended.tasksAsArray()).toEqual([first, second]);
});
//# sourceMappingURL=single-listener.js.map