// The sample shop this template shows where no shop is behind the page (its
// live demo, or your project before the workspace sets up a shop). It never
// reaches a live shop: there the page draws the shop's own catalog, banner and
// settings. Replace it with your own sample shop, or leave it: a live shop
// never loads these photos.
import hero from './demo/hero.webp'
import story from './demo/story.webp'
import p1 from './demo/p1.webp'
import p2 from './demo/p2.webp'
import p3 from './demo/p3.webp'
import p4 from './demo/p4.webp'
import p5 from './demo/p5.webp'
import p6 from './demo/p6.webp'
import p7 from './demo/p7.webp'
import p8 from './demo/p8.webp'

export const demo = {
  name: 'Casa Granate',
  tagline: 'Joyas y accesorios',
  about: 'Joyas y accesorios para llevar puestos o para regalar. Una tienda de demostración de la plantilla Carat.',
  announcement: 'Elige tu pieza y arma tu pedido en línea',
  hero,
  story,
  detail: 'Una pieza para usar sola o combinar con las que ya tienes. Guárdala por separado y límpiala con un paño suave y seco.',
  benefits: ['Para usar a diario', 'Para regalar', 'Guarda cada pieza por separado'],
  categories: [
    { id: 'anillos', name: 'Anillos' },
    { id: 'aretes', name: 'Aretes' },
    { id: 'collares', name: 'Collares y pulseras' },
  ],
  products: [
    { id: '1', name: 'Anillo granate oval', price_cents: 68000000, category_id: 'anillos', badge: 'Nuevo', image: p1 },
    { id: '2', name: 'Aretes gota de perla', price_cents: 29000000, category_id: 'aretes', image: p2 },
    { id: '3', name: 'Cadena cordón dorada', price_cents: 42000000, category_id: 'collares', image: p3 },
    { id: '4', name: 'Argollas gruesas', price_cents: 21000000, category_id: 'aretes', image: p4 },
    { id: '5', name: 'Pulsera de eslabones', price_cents: 36000000, category_id: 'collares', image: p5 },
    { id: '6', name: 'Broche hoja', price_cents: 12000000, image: p8 },
    { id: '7', name: 'Collar con dije verde', price_cents: 89000000, category_id: 'collares', badge: 'Nuevo', image: p7 },
    { id: '8', name: 'Anillo sello', price_cents: 49000000, category_id: 'anillos', image: p6 },
  ],
}
