# design-tattoo-stencil

Calculate overlapping crop rectangles for a life-size tattoo stencil. For a visual editor and print preview, visit [Design Tattoo Stencil](https://designtattoostencil.com/).

Install with `npm install design-tattoo-stencil`.

```js
const { planStencil } = require('design-tattoo-stencil')
const { rows, columns, tiles } = planStencil(350, 350)
console.log(rows, columns) // 2 2
console.log(tiles[3]) // { row: 2, column: 2, x: 180, y: 267, width: 170, height: 83 }
```

All measurements are in millimetres. Pass the desired print width and height, then optional settings. Defaults are A4 portrait with a 10 mm margin on each side and 10 mm overlap. For US Letter use `{ paperWidth: 215.9, paperHeight: 279.4, margin: 10, overlap: 10 }`.

Tiles are in reading order with one-based rows and columns. Crop the original design from (x, y) measured from its top left. Place each crop at the page margin at actual size. Keep the final partial tiles at their stated dimensions. Disable fit-to-page scaling and check a printed measurement before assembly.

This utility calculates geometry only. It does not generate images or PDFs. Invalid dimensions or layouts above 10,000 pages throw RangeError.
