interface D1Result<T=Record<string,unknown>>{success:boolean;results?:T[];meta?:{changes?:number}}
interface D1PreparedStatement{bind(...values:unknown[]):D1PreparedStatement;first<T=Record<string,unknown>>():Promise<T|null>;run<T=Record<string,unknown>>():Promise<D1Result<T>>}
interface D1Database{prepare(query:string):D1PreparedStatement;batch<T=unknown>(statements:D1PreparedStatement[]):Promise<D1Result<T>[]>}
interface PagesFunctionContext<Env>{request:Request;env:Env;params:Record<string,string>;waitUntil(promise:Promise<unknown>):void;passThroughOnException():void}
type PagesFunction<Env=unknown>=(context:PagesFunctionContext<Env>)=>Response|Promise<Response>;
