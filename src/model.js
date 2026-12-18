import * as T from 'three'

// Fictional artwork and dates for the renewal example. No payment credentials.
function artwork(renewed) {
  const canvas=document.createElement('canvas')
  canvas.width=1536
  canvas.height=960
  const c=canvas.getContext('2d')
  const ink=renewed?'#112b1a':'#111b4e'
  const fill=c.createLinearGradient(0,0,1536,960)
  const colors=renewed?['#ebffa6','#c1ff46','#96e548']:['#ffffff','#d4e1fb','#a6b8fa']
  colors.forEach((value,i)=>fill.addColorStop(i/2,value))
  c.fillStyle=fill
  c.fillRect(0,0,1536,960)
  c.save()
  c.translate(1300,580)
  c.strokeStyle=ink
  c.lineWidth=3
  for(let i=0;i<70;i++){
    c.beginPath()
    c.ellipse(0,0,130+i*6,430+i*3,i*.023,0,Math.PI*2)
    c.stroke()
  }
  c.restore()
  c.fillStyle=ink
  c.save()
  c.transform(1,0,-.2,1,0,0)
  c.font='1000 117px Arial'
  c.fillText('HF',112,180)
  c.restore()
  c.font='bold 38px Arial'
  c.fillText('BUSINESS',298,171)
  c.font='52px monospace'
  c.fillText('••••  0428',100,647)
  c.font='bold 32px Arial'
  c.fillText('VALID THRU',104,797)
  c.font='55px monospace'
  c.fillText(renewed?'01/30':'01/27',104,871)
  c.font='bold 46px Arial'
  c.fillText('HAMZA FAIDI',390,867)
  c.strokeStyle=ink
  c.lineWidth=10
  c.lineCap='round'
  for(let i=0;i<4;i++){
    c.beginPath()
    c.arc(308,432,48+i*29,-.57,.57)
    c.stroke()
  }
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=4
  return texture
}

export function paymentCard(renewed) {
  const card=new T.Group()
  const plate=new T.Shape()
  const w=2.4,h=1.5,r=.17
  plate.moveTo(-w+r,-h)
  plate.lineTo(w-r,-h)
  plate.quadraticCurveTo(w,-h,w,-h+r)
  plate.lineTo(w,h-r)
  plate.quadraticCurveTo(w,h,w-r,h)
  plate.lineTo(-w+r,h)
  plate.quadraticCurveTo(-w,h,-w,h-r)
  plate.lineTo(-w,-h+r)
  plate.quadraticCurveTo(-w,-h,-w+r,-h)
  const geometry=new T.ExtrudeGeometry(plate,{depth:.044,bevelThickness:.009,bevelSize:.012,bevelSegments:4})
  const {position,uv}=geometry.attributes
  for(let i=0;i<position.count;i++) uv.setXY(i,position.getX(i)/4.8+.5,position.getY(i)/3+.5)
  const front=new T.MeshBasicMaterial({map:artwork(renewed)})
  const edge=new T.MeshStandardMaterial({color:renewed?0x83c927:0x879dd4,metalness:.4,roughness:.4})
  card.add(new T.Mesh(geometry,[front,edge]))
  // Raised metal chip with separate contacts.
  const gold=new T.MeshStandardMaterial({color:0xffdb8a,roughness:.3,metalness:.42})
  function contact(x,y,width,height,material){
    const tile=new T.Mesh(new T.BoxGeometry(width,height,.009),material)
    tile.position.set(-1.77+x,.15+y,material===gold?.067:.057)
    card.add(tile)
  }
  contact(0,0,.582,.442,new T.MeshStandardMaterial({color:0x635133}))
  for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++){
    if(i===0 && j!==0) continue
    contact(i*.19,j*.144,.178,i===0?.414:.13,gold)
  }
  return card
}
