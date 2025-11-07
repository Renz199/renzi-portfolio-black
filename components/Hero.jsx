import Image from 'next/image'
import profile from '../public/profile.jpg'
import { motion } from 'framer-motion'
export default function Hero(){ return (
  <header className="hero container">
    <div style={{flex:'0 0 150px'}}>
      <Image src={profile} alt="Renzi" className="photo" width={150} height={150} priority />
    </div>
    <div>
      <motion.h1 initial={{opacity:0,y:6}} animate={{opacity:1,y:0}}>Renzi Ralph Gunita</motion.h1>
      <p className="tagline">Virtual Assistant • Tech Support • Customer Service</p>
      <p style={{marginTop:12,color:'#444'}}>I deliver reliable remote support, technical troubleshooting, and organized workflows that help teams run smoothly.</p>
      <a className="cta" href="#contact">Contact Me</a>
    </div>
  </header>
)}
