import fs from 'node:fs';
import path from 'node:path';

/**
 * Puerta de seguridad tras aligerar `public/`: comprueba que TODO asset que el
 * código referencia siga existiendo en disco. Un 404 en producción deja cards en
 * negro, y el build de Vite no lo detecta (los assets de public/ no se resuelven).
 */
let fuente = '';
function leerFuente(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) leerFuente(p);
    else if (/\.(ts|tsx)$/.test(e.name)) fuente += fs.readFileSync(p, 'utf8') + '\n';
  }
}
leerFuente('src');

// Rutas tipo `media/loquesea/archivo.ext` dentro de comillas o plantillas
const refs = new Set();
for (const m of fuente.matchAll(/["'`]([\w./-]*media\/[\w./-]+\.(?:mp4|jpg|jpeg|png|webp|webm))["'`]/g)) {
  refs.add(m[1].replace(/^\//, ''));
}
// Las plantillas usan ${G} = media/galeria y ${M} = media
for (const m of fuente.matchAll(/\$\{([GM])\}\/([\w./-]+\.(?:mp4|jpg|jpeg|png|webp|webm))/g)) {
  refs.add((m[1] === 'G' ? 'media/galeria/' : 'media/') + m[2]);
}

const faltan = [...refs].filter((r) => !fs.existsSync(path.join('public', r)));
console.log(`referencias encontradas: ${refs.size}`);
if (faltan.length) {
  console.log(`\n❌ FALTAN ${faltan.length} assets referenciados por el código:`);
  faltan.forEach((f) => console.log('   ' + f));
  process.exit(1);
}
console.log('✅ todos los assets referenciados existen');
