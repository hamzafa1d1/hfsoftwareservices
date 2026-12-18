import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

export function workstation() {
  const group = new T.Group()
  const shell = 0xe4e9fb, trim = 0xa7b4d1, dark = 0x151934, lime = 0xb5ff32
  const materials = new Map()
  function add(geometry, color, x, y, z) {
    if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({ color }))
    const mesh = new T.Mesh(geometry, materials.get(color))
    mesh.position.set(x,y,z)
    group.add(mesh)
    return mesh
  }
  function box(x,y,z,w,h,d,color,r=0) {
    return add(r ? new RoundedBoxGeometry(w,h,d,3,r) : new T.BoxGeometry(w,h,d),color,x,y,z)
  }
  function cord(...points) {
    const curve = new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
    add(new T.TubeGeometry(curve,80,.026,8),dark,0,0,0)
  }
  // Enclosure, inset seam, display bezel and a slightly convex CRT
  box(0,.12,0,2.83,.22,2.17,0x64729c,.075)
  box(0,.26,0,3,.22,2.34,trim,.07)
  box(0,1.94,-.24,3.14,3.24,2.14,0xc5d0ea,.14)
  box(0,1.94,.82,3.07,3.13,.09,0x344373,.04)
  box(0,1.94,1.1,3.18,3.26,.5,shell,.12)
  box(0,2.22,1.34,2.82,2.16,.14,trim,.07)
  box(0,2.22,1.387,2.69,2.04,.12,0x242c51,.06)
  const glass = box(0,2.22,1.41,2.58,1.94,.23,0x0b1021,.115)
  glass.material.roughness = .31
  const pixel = new T.MeshBasicMaterial({color:0xc1ff46})
  const eyes = [], smile = []
  function light(x,y,w,h) {
    const part = box(x,2.22+y,1.531,w,h,.014,lime)
    part.material = pixel
    smile.push(part)
    return part
  }
  for(const sign of [-1,1]) {
    eyes.push(light(.37*sign,.21,.146,.38))
    light(.49*sign,-.23,.12,.19)
    light(.37*sign,-.38,.121,.12)
  }
  light(0,-.50,.62,.12)
  for(let i=0;i<53;i++) box(0,1.35+i*.033,1.54,2.36,.005,.002,0x0e1727)
  // Drive, eject button, grille, badge and ventilation slots
  box(.66,.81,1.35,1.38,.16,.04,trim,.02)
  box(.66,.81,1.374,1.26,.075,.018,dark,.008)
  box(1.16,.6,1.38,.26,.085,.07,lime,.02)
  box(-1.15,.79,1.35,.36,.36,.058,0x263660,.025)
  for(let i=0;i<3;i++) box(-1.245+i*.095,.79,1.386,.055,.21,.02,[lime,0x497aff,shell][i]).rotation.z=-.22
  for(let i=0;i<6;i++) box(-.81+i*.091,.79,1.354,.04,.29,.02,0x52638b,.009)
  for(const side of [-1,1]) {
    for(let i=0;i<14;i++) box(side*1.571,2.88,-1.04+i*.109,.012,.76,.056,0x3c4868)
    for(let i=0;i<9;i++) box(side*1.571,.73,-1+i*.116,.01,.39,.06,0x3c4868)
  }
  box(0,1.96,-1.31,2.52,2.52,.06,trim,.03)
  for(let i=0;i<10;i++) box(0,2.9-i*.1,-1.345,2,.042,.02,dark)
  // Mechanical keyboard
  box(0,.1,2.42,3.44,.18,1.28,trim,.06)
  box(0,.18,2.42,3.46,.16,1.28,shell,.06)
  box(0,.255,2.42,3.28,.025,1.1,dark)
  for(let row=0;row<4;row++) {
    for(let col=0;col<13;col++) {
      const wide = row===3 && col===3
      const accent = (!row&&!col)||(row===2&&col===12)
      const color = accent ? lime : (col===0||col===12||row===3&&!wide ? trim : 0xfafaff)
      const x = (col-6)*.25+(wide?.75:0), z=2.02+row*.265
      box(x,.321,z,wide?1.73:.232,.155,.244,color,.029)
      if(!wide) box(x-.026,.399,z-.018,.053,.003,.016,0x66708d)
      if(wide) col+=6
    }
  }
  cord([-1.5,.21,2.06],[-2.27,.06,1.68],[-2.42,.06,.85],[-1.69,.06,.49],[-1.3,.29,.28])
  cord([2.27,.15,1.78],[2.5,.05,1.14],[2.92,.05,.42],[2.66,.05,-.38],[1.3,.16,-.54])
  box(2.27,.14,2.17,.61,.27,.91,shell,.129)
  box(2.27,.247,1.98,.525,.097,.35,trim,.048)
  box(2.27,.299,1.98,.018,.005,.31,dark)
  // Pixel art uses the same display plane as the resting smile.
  const glyphs = [
    ['00000000000','01110001110','11111011111','11111111111','11111111111','01111111110','00111111100','00011111000','00001110000','00000100000'],
    ['00000010000','00000010000','00100100100','01000100010','10000100001','01001000010','00101000100','00001000000','00010000000'],
    ['00100000100','00010001000','00111111100','01101110110','11111111111','10111111101','10100000101','00011011000']
  ].map(rows=>{
    const glyph = new T.Group()
    rows.forEach((row,y)=>[...row].forEach((bit,x)=>{
      if(bit==='0') return
      const dot = new T.Mesh(new T.BoxGeometry(.119,.119,.014),pixel)
      dot.position.set((x-5)*.12,2.22+((rows.length-1)/2-y)*.12,1.531)
      glyph.add(dot)
    }))
    group.add(glyph)
    glyph.visible=false
    return glyph
  })
  return {group, eyes, pixel, smile, glyphs}
}
