import { EventEmitter } from '..';
import { EventEmitter as SafeEventEmitter } from '../ee-safe';
import { TaskCollection } from '../task-collection';

for (const Emitter of [EventEmitter, SafeEventEmitter]) {
    describe(Emitter === EventEmitter ? 'EventEmitter' : 'safe EventEmitter', () => {
        it('prepends before a single existing listener', () => {
            const emitter = new Emitter();
            const order: string[] = [];
            emitter.on('ready', () => { order.push('first'); });
            emitter.prependListener('ready', () => { order.push('prepended'); });
            emitter.emit('ready');
            expect(order).toEqual(['prepended', 'first']);
        });

        it('reports a zero-argument once listener until it fires', () => {
            const emitter = new Emitter();
            emitter.once('ready', () => {});
            expect(emitter.eventNames()).toEqual(['ready']);
            expect(emitter.listenerCount('ready')).toBe(1);
            emitter.emit('ready');
            expect(emitter.eventNames()).toEqual([]);
            expect(emitter.listenerCount('ready')).toBe(0);
        });

        it('counts listeners independently of their parameter count', () => {
            const emitter = new Emitter();
            const event = Symbol('ready');
            emitter.once(event, () => {});
            expect(emitter.eventNames()).toEqual([event]);
            emitter.once('ready', (a, b) => {});
            expect(emitter.listenerCount('ready')).toBe(1);
            emitter.on('ready', () => {});
            expect(emitter.listenerCount('ready')).toBe(2);
            expect(emitter.eventNames()).toEqual(['ready', event]);
        });
    });
}

it('respects the insertion index without automatic rebuilding', () => {
    const first = () => {};
    const second = () => {};
    const tasks = new TaskCollection(0, false, second);
    tasks.insert(0, first);
    expect(tasks.tasksAsArray()).toEqual([first, second]);
    const appended = new TaskCollection(0, false, first);
    appended.insert(1, second);
    expect(appended.tasksAsArray()).toEqual([first, second]);
});
