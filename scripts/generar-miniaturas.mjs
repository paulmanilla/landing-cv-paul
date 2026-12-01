import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Miniaturas para el arco del hero.
 *
 * El arco pinta cada card a 66×112 px, pero cargaba los JPG ORIGINALES de la
 * galería (~203 KB cada uno): 6.8 MB descargados antes de que se vea nada, para
 * mostrarlos del tamaño de una uña. Eso era el grueso de la lentitud inicial.
 *
 * Aquí se generan versiones de 220px de ancho en `public/media/mini/`, con el
 * mismo nombre pero prefijo plano. La galería sigue usando los originales: ahí
 * la calidad sí importa y la carga ocurre bajo demanda.
 */

const ANCHO = 220;
const SALIDA = 'public/media/mini';

function buscarFfmpeg() {
  const base = path.join(
    process.env.LOCALAPPDATA || '',
    'Microsoft/WinGet/Packages'
  );
  const pilas = [base];
  while (pilas.length) {
    const dir = pilas.pop();
    let entradas;
    try {
      entradas = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of entradas) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) pilas.push(p);
      else if (e.name === 'ffmpeg.exe') return p;
    }
  }
  return 'ffmpeg'; // en el PATH
}

/** Nombre plano y estable: media/galeria/img/x.jpg → galeria-img-x.jpg */
export function nombreMini(rel) {
  return rel.replace(/^media\//, '').split('/').join('-');
}

const ffmpeg = buscarFfmpeg();
fs.mkdirSync(SALIDA, { recursive: true });

const gal = fs.readFileSync('src/data/galeria.ts', 'utf8');
const rutas = [
  ...new Set(
    [...gal.matchAll(/\$\{([GM])\}\/([\w./-]+\.(?:jpg|jpeg|png|webp))/g)].map(
      (m) => (m[1] === 'G' ? 'media/galeria/' : 'media/') + m[2]
    )
  ),
];

let hechas = 0;
let saltadas = 0;
let pesoOrigen = 0;
let pesoMini = 0;

for (const rel of rutas) {
  const origen = path.join('public', rel);
  if (!fs.existsSync(origen)) continue;
  const destino = path.join(SALIDA, nombreMini(rel));

  if (fs.existsSync(destino)) {
    saltadas++;
  } else {
    try {
      execFileSync(
        ffmpeg,
        ['-y', '-v', 'error', '-i', origen, '-vf', `scale=${ANCHO}:-2`, '-q:v', '5', destino],
        { stdio: 'pipe' }
      );
      hechas++;
    } catch {
      console.warn('  ⚠ no se pudo convertir:', rel);
      continue;
    }
  }
  pesoOrigen += fs.statSync(origen).size;
  pesoMini += fs.statSync(destino).size;
}

const mb = (b) => (b / 1048576).toFixed(1);
console.log(`miniaturas: ${hechas} nuevas, ${saltadas} ya existían`);
console.log(`peso original: ${mb(pesoOrigen)} MB → miniaturas: ${mb(pesoMini)} MB`);
