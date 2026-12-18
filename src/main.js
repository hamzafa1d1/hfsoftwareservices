import { createApp, h, ref, onMounted } from 'vue'

const degrees = Math.PI / 180
createApp({
  setup() {
    const canvas = ref(null)
    const ready = ref(false)
    const renewed = ref(false)
    let scene, start, angle = 0
    function turn(next) {
      angle = Math.max(-45,Math.min(45,next))
      scene.rotate(angle * degrees)
    }
    function toggle(){
      renewed.value = !renewed.value
      turn(0)
      scene.show(renewed.value,!matchMedia('(prefers-reduced-motion: reduce)').matches)
    }
    onMounted(async()=>{
      try {
        scene = (await import('./scene.js')).mount(canvas.value)
        scene.show(false)
        turn(0)
        ready.value = true
      } catch(error) {
        console.warn('Showing the static card illustration',error)
      }
    })
    return ()=>[
      !ready.value && h('img',{src:'/assets/poster.webp',alt:'Two example business cards with different expiry dates'}),
      h('canvas',{
        ref:canvas, class:{ready:ready.value}, tabindex:ready.value?0:-1,
        role:'button','aria-label':'Drag or use arrow keys to tilt the cards. Press Enter to run or reset the renewal demo.',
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
          if(Math.hypot(e.clientX-start.x,e.clientY-start.y)<5) toggle()
          start=null
        },
        onPointercancel(){start=null},
        onKeydown(e){
          if(e.key==='ArrowLeft') turn(angle-15)
          else if(e.key==='ArrowRight') turn(angle+15)
          else if(e.key==='Enter'||e.key===' ') toggle()
          else return
          e.preventDefault()
        }
      }),
      ready.value && h('div',{class:'controls'},[
        h('div',[
          h('a',{href:'#renewal',onClick:()=>{document.querySelector('#renewal').open=true}},'Card renewal demo'),
          h('output',{'aria-live':'polite'},renewed.value?'Renewed · 01/30':'Expiring · 01/27')
        ]),
        h('button',{onClick:toggle},renewed.value?'Reset demo':'Renew card')
      ])
    ]
  }
}).mount('#cards')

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
