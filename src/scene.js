import * as T from 'three'
import { workstation } from './model.js'

export function mount(canvas) {
  const renderer = new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-3.5,3.5,2.873,-2.873,.1,50)
  camera.position.set(0,6.9,16)
  camera.lookAt(0,1.6,0)
  const {group, eyes, pixel, smile, glyphs} = workstation()
  const pivot = new T.Group()
  group.position.set(-.12,0,-.78)
  pivot.add(group)
  scene.add(pivot)
  const key = new T.DirectionalLight(0xffffff,2.35)
  key.position.set(-4,7,4)
  scene.add(key,new T.HemisphereLight(0xfbffff,0x8c9bff,1.63))
  // Soft contact shadows under each component, rotating with the desk.
  const texture = document.createElement('canvas')
  texture.width = texture.height = 256
  const ctx = texture.getContext('2d')
  const gradient = ctx.createRadialGradient(128,128,0,128,128,128)
  gradient.addColorStop(0,'rgba(3,7,64,.95)')
  gradient.addColorStop(.55,'rgba(8,17,100,.56)')
  gradient.addColorStop(1,'rgba(8,17,100,0)')
  ctx.fillStyle=gradient
  ctx.fillRect(0,0,256,256)
  const shadow = new T.MeshBasicMaterial({map:new T.CanvasTexture(texture),transparent:true,depthWrite:false})
  for(const [x,z,w,d] of [[.12,-.02,5.3,4.1],[0,0,4.4,3.4],[0,2.42,5.1,1.95],[2.27,2.17,1.35,1.53]]) {
    const plane = new T.Mesh(new T.PlaneGeometry(w,d),shadow)
    plane.rotation.x=-Math.PI/2
    plane.position.set(x,0,z)
    group.add(plane)
  }
  const draw = () => renderer.render(scene,camera)
  const resize = new ResizeObserver(()=>{
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
    draw()
  })
  resize.observe(canvas)
  return {
    rotate(angle){pivot.rotation.y=angle;draw()},
    wink(active){eyes[1].scale.y=active?.25:1;draw()},
    color(value,index){
      pixel.color.set(value)
      smile.forEach(part=>part.visible=index===0)
      glyphs.forEach((part,i)=>part.visible=i+1===index)
      draw()
    },
  }
}
