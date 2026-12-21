import React,{useMemo,useRef,useEffect} from 'react';
import {Canvas,useFrame,useLoader,useThree} from '@react-three/fiber';
import {TextureLoader,Color,Vector3,CanvasTexture,Quaternion} from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {Float32BufferAttribute} from 'three';

function build(image){
    const {width:w,height:h}=image;
    const c=document.createElement('canvas');
    c.width=w;c.height=h;
    const ctx=c.getContext('2d');
    ctx.drawImage(image,0,0);
    const pixels=ctx.getImageData(0,0,w,h).data;
    const blocks=[];
    for(let i=0;i<w*h;i++){
        const [r,g,b,a]=pixels.subarray(i*4,i*4+4);
        if(a<64)continue;
        const color=new Color((r<<16)|(g<<8)|b);
        const block=new RoundedBoxGeometry(1,1,2.3+Math.max(r,g,b)/180,1,.065);
        const colors=new Float32Array(block.attributes.position.count*3);
        for(let j=0;j<colors.length;j+=3)color.toArray(colors,j);
        block.setAttribute('color',new Float32BufferAttribute(colors,3));
        blocks.push(block.translate(i%w,-Math.floor(i/w),0));
    }
    const model=mergeGeometries(blocks).center();
    model.computeBoundingBox();
    const {max}=model.boundingBox;
    const s=1.53/Math.max(max.x,max.y);
    return model.scale(s,s,s);
}
const X = new Vector3(1,0,0);
const JORIK = './assets/jorik.glb';

function Jorik({time, gesture}) {
    const {scene} = useLoader(GLTFLoader, JORIK);
    const rig = useMemo(() => {
        // Keep the cached GLB in its bind pose across remounts.
        const owl = clone(scene);
        const nodes = owl.getObjectByName('geo_body').skeleton.bones;
        const bones = Object.fromEntries(nodes.map(bone => [bone.name, bone]));
        const reach = new Quaternion().setFromAxisAngle(new Vector3(0,1,0), .54);
        return {
            owl, bones, reach,
            left: bones.wing_left.quaternion.clone(),
            right: bones.wing_right.quaternion.clone()
        };
    }, [scene]);
    const nodes = rig.bones;
    useFrame(() => {
        const t = time.current;
        const breath = Math.sin(t*2.15);
        const blink = Math.max(0, 1-Math.abs(t%4.7-3.5)/.105);
        nodes.eye_left.scale.z = nodes.eye_right.scale.z = 1-.95*blink;
        nodes.body.rotation.set(-.055 + .015*breath, -.075, .035 + .075*gesture.current);
        nodes.body.position.y = .125 + .005*breath;
        nodes.hat.rotation.x = .035 + .015*Math.sin(t*2.15-.6) - .08*gesture.current;
        nodes.wing_right.quaternion.setFromAxisAngle(X, .27+.04*breath+.23*gesture.current).premultiply(rig.reach).multiply(rig.right);
        nodes.wing_left.quaternion.setFromAxisAngle(X, .96-.04*breath).multiply(rig.left);
        nodes.foot_left.rotation.y = .18;
        nodes.foot_right.rotation.y = -.18;
    });
    return <group rotation-y={Math.PI/2}>
        <primitive object={rig.owl} position-x={-nodes.root.position.x}/>
    </group>;
}

function softSpot(){
    const c=document.createElement('canvas');
    c.width=c.height=128;
    const ctx=c.getContext('2d');
    const gradient=ctx.createRadialGradient(64,64,0,64,64,64);
    gradient.addColorStop(0,'#fff');
    gradient.addColorStop(.42,'#ffffff80');
    gradient.addColorStop(1,'#ffffff00');
    ctx.fillStyle=gradient;
    ctx.fillRect(0,0,128,128);
    return new CanvasTexture(c);
}

const flecks = [[-.18,.065],[-.12,-.115],[.137,.115],[.09,-.153],[-.072,.173],[.172,-.033]];

function Relic({src,time,gesture,spot,tint}){
    const texture=useLoader(TextureLoader,src);
    const geometry=useMemo(()=>build(texture.image),[texture]);
    const magic=useRef();
    const mesh=useRef();
    const sparks=useRef();
    useFrame(()=>{
        const t=time.current;
        mesh.current.rotation.set(.16,-.18+.28*Math.sin(t*1.6)+.35*gesture.current,-.13);
        magic.current.position.y=.685+.023*Math.sin(t*2.15-.5)+.055*gesture.current;
        sparks.current.children.forEach((cube,i)=>{
            cube.position.y=flecks[i][1]+.016*Math.sin(t*2+i);
            cube.scale.setScalar(.009+.006*Math.cos(t*2.8+3*i));
        });
    });
    return <group ref={magic} position={[-.555,.69,.135]}>
        <sprite scale={.65}>
            <spriteMaterial color={tint} opacity={.27} map={spot} depthWrite={false}/>
        </sprite>
        <group ref={sparks}>
            {flecks.map(([x,y],i)=><mesh key={i} position={[x,y,0]} rotation-z={Math.PI/4}>
                <boxGeometry/>
                <meshBasicMaterial color={tint}/>
            </mesh>)}
        </group>
        <pointLight color={tint} intensity={.32} distance={.69}/>
        <mesh ref={mesh} geometry={geometry} scale={.092}>
            <meshStandardMaterial vertexColors metalness={.15} roughness={.48}/>
        </mesh>
    </group>;
}

function Showcase({src,angle,paused,draw,tint}) {
    const viewport = useThree(state => state.viewport);
    const invalidate = useThree(state => state.invalidate);
    const scale = Math.min(viewport.height / 1.11, viewport.width / 1.54);
    const turn = useRef();
    const time = useRef(0);
    const gesture = useRef(0);
    const lastChange = useRef(-1);
    const previous = useRef(src);
    const spot = useMemo(softSpot, []);
    useEffect(() => () => spot.dispose(), [spot]);
    useEffect(() => {
        if(previous.current !== src){
            lastChange.current = time.current;
            previous.current = src;
        }
    },[src]);
    useEffect(() => {
        draw.current = invalidate;
        return () => { draw.current = null; };
    }, [draw, invalidate]);
    useFrame((_, delta) => {
        time.current = paused ? 0 : time.current + Math.min(delta, .05);
        const progress = Math.min(1, (time.current - lastChange.current)/.62);
        gesture.current = paused || progress<=0 ? 0 : Math.sin(progress*Math.PI)**2;
        turn.current.rotation.y = angle.current - .29;
    }, -1);
    return <group rotation-x={.17} scale={scale}>
        <group ref={turn}>
            <group position={[.105,-.431,0]}>
                <mesh rotation-x={-Math.PI/2} position-y={.001}>
                    <planeGeometry args={[1.06,.8]}/>
                    <meshBasicMaterial map={spot} transparent color="black" opacity={.85} depthWrite={false}/>
                </mesh>
                <Jorik time={time} gesture={gesture}/>
                <Relic src={src} time={time} gesture={gesture} spot={spot} tint={tint}/>
            </group>
        </group>
    </group>;
}

export default function Scene({visible,poster,...props}){
    return <Canvas fallback={poster} orthographic dpr={[1,2]}
        frameloop={!visible?'never':props.paused?'demand':'always'}
        camera={{position:[0,0,10],zoom:100,near:.1,far:30}}>
        <ambientLight intensity={1.32}/>
        <directionalLight position={[-3,5,4]} intensity={2.75}/>
        <directionalLight position={[4,2,-3]} color="#ff6a50" intensity={2.6}/>
        <directionalLight position={[4,1,2]} color="#aaccff" intensity={.88}/>
        <Showcase {...props}/>
    </Canvas>
}
