import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';

export default function PartyScene({ cake = false }) {
  return <div className="scene" aria-hidden="true"><Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7] }}><ambientLight intensity={1.3}/><pointLight position={[4, 4, 5]} intensity={25} color="#ffb5d0"/><Sparkles count={35} scale={9} size={3} speed={.3} color="#fff2aa"/><Float speed={1.4} rotationIntensity={.7} floatIntensity={1.5}>{cake ? <CakeModel/> : <><mesh position={[-2, .8, 0]}><sphereGeometry args={[.55, 24, 24]}/><meshStandardMaterial color="#ff6e9d" roughness={.25}/></mesh><mesh position={[2, -.7, -.4]}><sphereGeometry args={[.72, 24, 24]}/><meshStandardMaterial color="#ffb749" roughness={.25}/></mesh><mesh position={[0, 1.7, -.8]}><torusGeometry args={[.45, .12, 12, 32]}/><meshStandardMaterial color="#a889ff"/></mesh></>}</Float></Canvas></div>;
}

function CakeModel() {
  return <group><mesh position={[0,-.2,0]}><cylinderGeometry args={[1.25,1.3,.8,48]}/><meshStandardMaterial color="#ff8fba"/></mesh><mesh position={[0,.3,0]}><cylinderGeometry args={[1.17,1.2,.22,48]}/><meshStandardMaterial color="#fff0cd"/></mesh>{[-.55,0,.55].map((x,i)=><group key={i} position={[x,.75,0]}><mesh><cylinderGeometry args={[.045,.045,.55,12]}/><meshStandardMaterial color="#fff2a8"/></mesh><mesh position={[0,.34,0]}><sphereGeometry args={[.1,12,12]}/><meshBasicMaterial color="#ff8d45"/></mesh></group>)}</group>;
}
