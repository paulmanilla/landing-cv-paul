/**
 * Punto ÚNICO de registro de GSAP. Todas las secciones importan de aquí
 * para garantizar que los plugins se registran una sola vez.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export { gsap, ScrollTrigger, useGSAP };
