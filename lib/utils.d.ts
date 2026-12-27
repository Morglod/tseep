import type { Listener } from './types';
export declare function nullObj(): {};
export type ArgsNum<T extends (...args: any[]) => any> = T extends (...args: infer K) => any ? K["length"] : never;
export declare function countOnceListeners(listeners: Listener | Listener[] | undefined): number;
