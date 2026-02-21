import { useGSAP } from '@gsap/react'
import gsap from "gsap"
import React, { useRef, useState } from 'react'

const App = () => {
  const [xvalue,setXvalue] = useState(0)
  const [rotateX,setRotate] = useState(0)
  const gsapref = useRef()

  const random=gsap.utils.random(-500,500,100)
  const rotate=gsap.utils.random(-360,360,30)

  useGSAP(()=>{
    gsap.to(gsapref.current,{
      x:xvalue,
      duration:1,
      rotate:rotateX
    })
  },{scope:'container',dependencies:[xvalue,rotateX]})
  return (
   <>
   <div className="container">
    <div className="inner">

    <button onClick={()=>{
      setXvalue(random)
      setRotate(rotate)
    }}>
      animate
    </button>
    <div className="box" ref={gsapref}>
      
    </div>
    </div>
   </div>
   </>
  )
}

export default App