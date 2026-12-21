'use strict'
function planStencil(width, height, {paperWidth=210, paperHeight=297, margin=10, overlap=10}={}) {
  const w = paperWidth - 2*margin
  const h = paperHeight - 2*margin
  if (![width,height,paperWidth,paperHeight,margin,overlap].every(Number.isFinite)
      || Math.min(width,height)<=0 || margin<0 || overlap<0 || overlap>=Math.min(w,h))
    throw new RangeError('Check stencil and paper dimensions, margins and overlap in mm')
  const count = (size, span) => 1 + Math.max(0, Math.ceil((size-span)/(span-overlap)))
  const columns = count(width,w)
  const rows = count(height,h)
  if (rows*columns>10000) throw new RangeError('Layout exceeds 10000 pages')
  const tiles = Array.from({length:rows*columns}, (_,i)=>{
    const col = i%columns
    const row = Math.floor(i/columns)
    const x = col*(w-overlap)
    const y = row*(h-overlap)
    return {row:row+1,column:col+1,x,y,width:Math.min(w,width-x),height:Math.min(h,height-y)}
  })
  return {rows,columns,tiles}
}
module.exports = {planStencil}
