import type { Listener } from './types';

export function nullObj() {
    const x = {};
    (x as any).__proto__ = null;
    return x;
}

export type ArgsNum<T extends (...args: any[]) => any> = T extends (...args: infer K) => any ? K["length"] : never;

export function countOnceListeners(listeners: Listener | Listener[] | undefined): number {
    return typeof listeners === 'function' ? 1 : listeners?.length || 0;
}
