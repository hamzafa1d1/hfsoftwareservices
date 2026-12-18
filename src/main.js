import { createApp, h, ref, onMounted } from 'vue'

const degrees = Math.PI / 180
const initial = -29
const palette = ['#c1ff46','#87efba','#80caff','#ff9bd0']
createApp({
  setup() {
    const canvas = ref(null)
    const ready = ref(false)
    let scene, start, angle = initial, color = 0, timer
    function turn(next) {
      angle = next
      scene.rotate(angle * degrees)
    }
    function change() {
      color = (color + 1) % palette.length
      scene.color(palette[color],color)
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
        clearTimeout(timer)
        scene.wink(true)
        timer = setTimeout(()=>scene.wink(false),250)
      }
    }
    onMounted(async()=>{
      try {
        scene = (await import('./scene.js')).mount(canvas.value)
        turn(initial)
        ready.value = true
      } catch(error) {
        console.warn('Showing the static workstation',error)
      }
    })
    return ()=>[
      !ready.value && h('img',{src:'/assets/poster.webp',alt:'A retro computer with a smiling orange pixel face'}),
      h('canvas',{
        ref:canvas, class:{ready:ready.value}, tabindex:ready.value?0:-1,
        role:'button','aria-label':'Rotate computer with arrow keys. Click or press Enter to change pixel art.',
        onPointerdown(e){
          if (!e.isPrimary) return
          canvas.value.setPointerCapture(e.pointerId)
          start = {x:e.clientX,y:e.clientY,angle}
        },
        onPointermove(e){
          if(start && e.isPrimary) turn(start.angle+(e.clientX-start.x)*300/canvas.value.clientWidth)
        },
        onPointerup(e){
          if(!start || !e.isPrimary) return
          if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<5) change()
          start=null
        },
        onPointercancel(){start=null},
        onKeydown(e){
          if(e.key==='ArrowLeft') turn(angle-15)
          else if(e.key==='ArrowRight') turn(angle+15)
          else if(e.key==='Enter'||e.key===' ') change()
          else return
          e.preventDefault()
        }
      }),
      ready.value && h('div',{class:'controls'},[
        h('button',{'aria-label':'Rotate left',onClick:()=>turn(angle-20)},'←'),
        h('button',{title:'Reset angle','aria-label':'Reset angle',onClick:()=>turn(initial)},'Drag to spin / Tap screen'),
        h('button',{'aria-label':'Rotate right',onClick:()=>turn(angle+20)},'→')
      ])
    ]
  }
}).mount('#computer')

const clock = new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Tunis',hour:'2-digit',minute:'2-digit'})
createApp({
  setup(){
    const now = ref(new Date())
    setInterval(()=>now.value=new Date(),10000)
    return ()=>clock.format(now.value)
  }
}).mount('time')

const copy = document.querySelector('#copy')
if(copy && navigator.clipboard) {
  const email = copy.textContent
  createApp({
    setup(){
      const label = ref('Copy')
      let timer
      async function copyAddress(){
        try {
          await navigator.clipboard.writeText(email)
          label.value='Copied!'
        } catch {
          label.value='Select email manually'
        }
        clearTimeout(timer)
        timer=setTimeout(()=>label.value='Copy',2500)
      }
      return ()=>[email,h('button',{'aria-live':'polite',onClick:copyAddress},label.value)]
    }
  }).mount(copy)
}
