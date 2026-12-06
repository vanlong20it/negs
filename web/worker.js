// Runs the engine off the main thread: rayon can't block the main thread, and
// a panic (RuntimeError: unreachable) kills the module, which the page then
// replaces with a new worker instead of reloading. The engine broadcasts the
// panic's message to the page itself (see crates/spektrafilm-wasm).
import { client } from "./engine.js";
import { threadPool } from "./pool.js";

// rayon's pool workers, which share the module's memory. Safari keeps them,
// and so that memory (about 1 GB), when only this worker is terminated:
// every engine replaced in a tab, or page left, added its memory until a
// new one ran out. `dispose` ends them (web/pool.js).
const pool = threadPool();

let started, engine, wasm;
// The engine's code, about 11 MB: fetched here, still compiled as it streams,
// so the page can show its download on a first visit ({ progress } messages,
// a fraction; later visits get it from the service worker at once).
async function engineCode(url) {
  const res = await fetch(url);
  if (!res.ok || !res.body) return res;
  // The body arrives decoded, so the total is the file's own size: a
  // compressed response's length isn't (nginx gzips it, chunked); a package
  // lists every file's size in build-info.json.
  const total = res.headers.get("Content-Encoding") || !res.headers.get("Content-Length")
    ? await packagedSize(url) : Number(res.headers.get("Content-Length"));
  if (!total) return res;
  let loaded = 0, shown = 0;
  const counted = res.body.pipeThrough(new TransformStream({
    transform(chunk, out) {
      loaded += chunk.byteLength;
      if (loaded - shown > total / 50 || loaded === total) postMessage({ progress: loaded / total, bytes: total }), shown = loaded;
      out.enqueue(chunk);
    },
  }));
  return new Response(counted, { headers: { "Content-Type": "application/wasm" } });
}
async function packagedSize(url) {
  try {
    const base = new URL("./", import.meta.url);
    const { assets } = await (await fetch(new URL("build-info.json", base))).json();
    return assets.find((a) => a.path === url.href.slice(base.href.length))?.bytes ?? 0;
  } catch {
    return 0; // the dev server's files, or no package: no progress shown
  }
}
async function start(kind, threads, instance) {
  wasm = threads ? await import("./pkg-threads/index.js") : await import("./pkg/spektrafilm_wasm.js");
  await wasm.default({ module_or_path: await engineCode(new URL(threads ? "./pkg-threads/index_bg.wasm" : "./pkg/spektrafilm_wasm_bg.wasm", import.meta.url)) });
  wasm.setInstance(instance);
  if (threads) await pool.start(wasm, navigator.hardwareConcurrency);
  engine = client(wasm, kind);
  await engine.start();
  return { backend: engine.backend(), threads: threads ? navigator.hardwareConcurrency : 1 };
}

onmessage = async ({ data: { id, method, args } }) => {
  if (method === "dispose") {
    pool.end(wasm);
    return close();
  }
  try {
    if (method === "init") return postMessage({ id, result: await (started = start(...args)) });
    // Calls sent while the engine starts wait for it.
    await started;
    const result = await engine[method](...args);
    postMessage({ id, result }, [result?.rgba?.buffer, result?.scan?.buffer].filter(Boolean));
  } catch (e) {
    postMessage({ id, error: String(e?.message ?? e), code: e?.code, crashed: e instanceof WebAssembly.RuntimeError });
  }
};
