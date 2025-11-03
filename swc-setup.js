import * as swcWasm from "@swc/wasm";
import * as swcCore from "@swc/core";

// Forzamos a Vite a usar WASM en lugar del binding nativo
if (swcCore.isWasm === false && swcWasm) {
    swcCore.transform = swcWasm.transform;
    swcCore.isWasm = true;
    console.log("✅ Usando @swc/wasm en lugar de binario nativo");
}
