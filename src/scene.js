import * as T from 'three'
import { paymentCard } from './model.js'

export function mount(canvas) {
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
  const scene=new T.Scene()
  const camera=new T.OrthographicCamera(-3.55,3.55,2.914,-2.914,.1,50)
  camera.position.z=10
  const cards=[paymentCard(false),paymentCard(true)]
  const group=new T.Group()
  group.add(...cards)
  const key=new T.DirectionalLight(0xffffff,3)
  key.position.set(-2,4,6)
  scene.add(group,key,new T.HemisphereLight(0xffffff,0x9cafff,1.8))
  const draw=()=>renderer.render(scene,camera)
  const resize=new ResizeObserver(()=>{
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false)
    draw()
  })
  resize.observe(canvas)
  let frame, mix=0
  function pose(t){
    mix=t
    // Separate the two cards sideways while they swap depth.
    cards.forEach((card,i)=>{
      const front=i===0?1-t:t
      const side=i===0?1:-1
      card.scale.setScalar(1-.17*Math.sin(Math.PI*t))
      const swing=Math.sin(Math.PI*t)
      card.position.set(.49-front*.98+side*swing*1.72,.73-front*1.46,front*1.15-.575)
      card.rotation.set(.16-.28*front,-.23+.36*front+side*swing*1.25,.24-front*.42)
    })
    draw()
  }
  return {
    rotate(angle){group.rotation.y=angle;draw()},
    show(renewed,animate=false){
      cancelAnimationFrame(frame)
      const end=Number(renewed)
      if(!animate) return pose(end)
      const from=mix, start=performance.now()
      function swap(now){
        const t=Math.min(1,(now-start)/640)
        pose(from+(end-from)*(.5-.5*Math.cos(t*Math.PI)))
        if(t<1) frame=requestAnimationFrame(swap)
      }
      swap(start)
    }
  }
}
