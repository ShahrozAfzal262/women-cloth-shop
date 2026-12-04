// Photos without a usable background-free cut-out (a close-up, not a full figure)
const NO_CUT = new Set(['emerald-lawn'])

const p = (id, file, name, type, pieces, fabric, price, was, color, note) => {
  const img = `/images/${file}`
  const cut = NO_CUT.has(id) ? null : `/images/cut/${file.replace(/\.\w+$/, '')}.webp`
  // pic: the cut-out when there is one, otherwise the original photo
  return { id, img, cut, pic: cut || img, name, type, pieces, fabric, price, was, color, note, sizes: ['XS', 'S', 'M', 'L', 'XL'] }
}

export const products = [
  p('lilac-bloom', 'w1.webp', 'Lilac Bloom Silk Kurta', '2 Pc Set', ['Kurta', 'Trouser'], 'Printed Silk', 8900, 11200, '#b9a7cf', 'Soft lilac silk with a hand-painted floral border.'),
  p('maroon-classic', 'w2.webp', 'Maroon Raw Silk 2 Pc', '2 Pc Set', ['Kurta', 'Trouser'], 'Raw Silk', 6400, 7900, '#7d1f2c', 'A clean collared kurta in deep maroon, made for every day.'),
  p('emerald-lawn', 'w3.webp', 'Emerald Printed Lawn 3 Pc', '3 Pc Set', ['Kurta', 'Trouser', 'Dupatta'], 'Cotton Lawn', 5600, 6900, '#2f6b55', 'Panelled print with mirror-work tassels and a lace trim.'),
  p('bottle-green', 'w4.webp', 'Bottle Green Khaddar 3 Pc', '3 Pc Set', ['Kurta', 'Trouser', 'Dupatta'], 'Khaddar', 7800, 9400, '#1f3d33', 'Embroidered neckline with a woven border dupatta.'),
  p('rust-paisley', 'w5.webp', 'Rust Paisley Shawl Set', 'Co-ord Set', ['Kurta', 'Pants', 'Shawl'], 'Cotton Silk', 9800, 12400, '#9a3b26', 'An all-over paisley shawl over a simple black base.'),
  p('ivory-navy', 'w6.webp', 'Ivory Kurta, Navy Shawl', '3 Pc Set', ['Kurta', 'Trouser', 'Shawl'], 'Imported Cotton', 6900, 8200, '#2c3b66', 'Ivory kurta with a calligraphy-printed navy shawl.'),
  p('navy-heritage', 'w8.webp', 'Navy Heritage 3 Pc', '3 Pc Set', ['Kurta', 'Trouser', 'Shawl'], 'Tencel', 7400, 8800, '#27305a', 'Geometric heritage print with a rich, warm shawl.'),
  p('ivory-embroidered', 'w9.jpg', 'Ivory Embroidered Lawn 3 Pc', '3 Pc Set', ['Kurta', 'Trouser', 'Dupatta'], 'Cotton Lawn', 5200, 6400, '#a6363b', 'Thread-embroidered front with a printed dupatta.'),
  p('gota-neck', 'w10.jpg', 'Gota Neckline Printed 3 Pc', '3 Pc Set', ['Kurta', 'Trouser', 'Dupatta'], 'Cotton Silk', 8200, 9900, '#b9822f', 'Gold gota neckline with a striped pom-pom dupatta.'),
  p('blush-chiffon', 'w11.jpg', 'Blush Embroidered Chiffon 3 Pc', 'Formal', ['Shirt', 'Trouser', 'Dupatta'], 'Chiffon', 14500, 17900, '#d7a3ad', 'Sequin and resham embroidery on soft blush chiffon.'),
]

export const byId = (id) => products.find((x) => x.id === id)
export const money = (n) => 'Rs ' + n.toLocaleString('en-PK')
export const off = (x) => Math.round((1 - x.price / x.was) * 100)

export const fabrics = ['Imported Cotton', 'Tencel Denim', 'Cotton Silk', 'Lawn', 'Khaddar', 'Chiffon', 'Raw Silk']

export const categories = [
  { title: 'New Season', sub: 'Winter edit, 24 styles', id: 'gota-neck', big: true, tint: '#ebe6de' },
  { title: '2 Pc Sets', sub: 'Kurta and trouser', id: 'maroon-classic', tint: '#e6e4e0' },
  { title: 'Co-ord Sets', sub: 'Matched and easy', id: 'ivory-navy', tint: '#ecead9' },
  { title: '3 Pc Sets', sub: 'With dupatta', id: 'bottle-green', tint: '#e2e6e3' },
  { title: 'Formals', sub: 'For the big days', id: 'blush-chiffon', tint: '#efe5e3' },
]

export const acts = [
  { word: 'Block', label: 'Act one', text: 'Hand-carved wooden blocks stamp every metre of cotton, one repeat at a time, so no two pieces are quite the same.', ids: ['ivory-embroidered', 'gota-neck', 'blush-chiffon'] },
  { word: 'Loom', label: 'Act two', text: 'Woven borders and shawls come off small looms, the yarn dyed before it is woven so the colour lives in the thread.', ids: ['navy-heritage', 'ivory-navy', 'rust-paisley'] },
  { word: 'Every Day', label: 'Act three', text: 'Easy silhouettes in soft fabrics, cut to be worn on repeat: to work, to lunch, and home again.', ids: ['maroon-classic', 'lilac-bloom', 'bottle-green'] },
]

export const journal = [
  { title: 'How a block print gets its colour', text: 'Inside the dye room, where each shade is mixed by eye and tested on a scrap before it touches a full bolt.', id: 'emerald-lawn' },
  { title: 'Choosing your size without guessing', text: 'Measure bust, waist and hip once, then use our chart. Every piece lists its fit, so you know what to expect.', id: 'lilac-bloom' },
  { title: 'Caring for printed cotton', text: 'Wash cold, dry in shade and iron on the reverse. The prints soften and look better with every wash.', id: 'navy-heritage' },
]
