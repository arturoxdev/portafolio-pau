import type { ImageMetadata } from 'astro';
import sanJeronimo from '../assets/covers/san-jeronimo.png';
import lasAguilas from '../assets/covers/las-aguilas.png';
import cancionLasAguilas from '../assets/covers/cancion-las-aguilas.png';
import shakespeare from '../assets/covers/shakespeare.png';
import aldamaCoyoacan from '../assets/covers/aldama-coyoacan.png';
import aldamaDelCarmen from '../assets/covers/aldama-del-carmen.jpg';
import elPedregal from '../assets/covers/el-pedregal.jpg';
import vivirAqui from '../assets/covers/vivir-aqui.jpg';
import olivarDeLosPadres from '../assets/covers/olivar-de-los-padres.jpg';
import manifesting from '../assets/covers/manifesting.jpg';
import santaCatarina from '../assets/covers/santa-catarina.jpg';
import sanAngelInn from '../assets/covers/san-angel-inn.jpg';
import villaVerdun from '../assets/covers/villa-verdun.jpg';
import insurgentes from '../assets/covers/insurgentes.jpg';
import folkloreMexicano from '../assets/covers/folklore-mexicano.jpg';
import santaCatarinaArbolada from '../assets/covers/santa-catarina-arbolada.jpg';
import lasAguilasCondominio from '../assets/covers/las-aguilas-condominio.jpg';
import bosqueReal from '../assets/covers/bosque-real.jpg';
import ranchoSanAgustin from '../assets/covers/rancho-san-agustin.jpg';
import lomasDeLaHerradura from '../assets/covers/lomas-de-la-herradura.jpg';
import lomasDeTetelpan from '../assets/covers/lomas-de-tetelpan.jpg';
import sanJeronimoPoster from '../assets/san-jeronimo-poster.png';

export type Platform = 'tiktok' | 'instagram';

export interface Video {
  title: string;
  subtitle: string;
  client: string;
  url: string;
  // Vistas en miles (primera columna de la hoja de métricas).
  views: number;
  cover: ImageMetadata;
  // Por defecto TikTok; los reels de Instagram cambian la etiqueta y el CTA.
  platform?: Platform;
  // Si existe, la tarjeta reproduce el video dentro del feed en lugar de mostrar la portada.
  clip?: { src: string; poster: ImageMetadata };
}

const tiktok = (id: string) => `https://www.tiktok.com/@luxuryhabitatmx/video/${id}`;
const reel = (code: string) => `https://www.instagram.com/reel/${code}/`;
const client = 'Luxury Habitat';

// La galería se muestra de más a menos vistas.
const catalog: Video[] = [
  { title: 'San Jerónimo', subtitle: 'La Magdalena Contreras', client, url: tiktok('7693609749341932820'), views: 21.6, cover: sanJeronimo, clip: { src: '/videos/san-jeronimo.mp4', poster: sanJeronimoPoster } },
  { title: 'Las Águilas', subtitle: 'Moderno industrial', client, url: tiktok('7652500636650458385'), views: 5.5, cover: lasAguilas },
  { title: 'Canción Las Águilas', subtitle: 'Recorrido en una canción', client, url: tiktok('7585328645745429771'), views: 3.5, cover: cancionLasAguilas },
  { title: 'Shakespeare', subtitle: 'Departamento de 2 niveles', client, url: tiktok('7639111833906957569'), views: 3.7, cover: shakespeare },
  { title: 'Aldama Coyoacán', subtitle: 'Especial Día del Amor', client, url: tiktok('7607472144888466705'), views: 1.3, cover: aldamaCoyoacan },

  { title: 'Aldama · Parte 2', subtitle: 'Casa nueva en Del Carmen, Coyoacán', client, url: tiktok('7615409495140846856'), views: 57.6, cover: aldamaDelCarmen },
  { title: 'El Pedregal', subtitle: 'Video aspiracional', client, url: tiktok('7525295669360332049'), views: 57.1, cover: elPedregal },
  { title: 'Vivir aquí', subtitle: 'Video aspiracional', client, url: tiktok('7637690771637914888'), views: 51.5, cover: vivirAqui },
  { title: 'Olivar de los Padres', subtitle: 'Álvaro Obregón', client, url: tiktok('7540414467037777153'), views: 51.2, cover: olivarDeLosPadres },
  { title: 'Manifesting', subtitle: 'Video aspiracional', client, url: reel('DPO8xaxDdQp'), views: 35.9, cover: manifesting, platform: 'instagram' },
  { title: 'Santa Catarina', subtitle: 'Casa nueva en condominio, Coyoacán', client, url: tiktok('7610855470722485520'), views: 35.6, cover: santaCatarina },
  { title: 'San Ángel Inn', subtitle: 'Obra del Arq. Jorge Borja', client, url: tiktok('7499265532324039937'), views: 33.2, cover: sanAngelInn },
  { title: 'Villa Verdún', subtitle: 'Penthouse tour', client, url: tiktok('7529717867848224017'), views: 30.6, cover: villaVerdun },
  { title: 'Insurgentes', subtitle: 'Penthouse en San José Insurgentes', client, url: tiktok('7514125594485853441'), views: 25.5, cover: insurgentes },
  { title: 'Folklore Mexicano', subtitle: 'Santa Catarina, Coyoacán', client, url: tiktok('7645471925657013520'), views: 22.3, cover: folkloreMexicano },
  { title: 'Casa Santa Catarina', subtitle: 'Residencia arbolada en Coyoacán', client, url: reel('DYBFjj7jjuY'), views: 17.6, cover: santaCatarinaArbolada, platform: 'instagram' },
  { title: 'Las Águilas', subtitle: 'Casa en condominio', client, url: tiktok('7532317095313362193'), views: 15.7, cover: lasAguilasCondominio },
  { title: 'You Made It', subtitle: 'Bosque Real, Huixquilucan', client, url: tiktok('7676894568754777365'), views: 15.4, cover: bosqueReal },
  { title: 'Rancho San Agustín', subtitle: 'Desierto de los Leones', client, url: tiktok('7620547108856270098'), views: 11.7, cover: ranchoSanAgustin },
  { title: 'Lomas de la Herradura', subtitle: 'Huixquilucan', client, url: tiktok('7660884975805287701'), views: 6.4, cover: lomasDeLaHerradura },
  { title: 'Golden Hour', subtitle: 'Lomas de Tetelpan', client, url: tiktok('7707731595838606613'), views: 3.57, cover: lomasDeTetelpan },
];

export const videos = [...catalog].sort((a, b) => b.views - a.views);
