import { Canvas } from "@react-three/fiber";
import { Suspense, useState , useEffect ,useRef} from "react";
import Loader from "../components/Loader";
import { Island } from "../models/Island";
import { Sky } from "../models/Sky";
import { Bird } from "../models/Bird";
import { Plane } from "../models/Plane";
import Homeinfo from "../components/Homeinfo";
import sakura from "../assets/sakura.mp3"
import { soundon , soundoff } from "../assets/icons";



function Home() {
  const [isRotating, setIsRotating] = useState(false);
  const [currentStage , setCurrentStage]=useState(1);
  const audioRef = useRef(new Audio(sakura)); 

  const [isPlayingAudio , setIsPlayingAudio]=useState(true);

  audioRef.current.volume=0.3;
  audioRef.current.loop=true;

  useEffect(()=>{
   if(isPlayingAudio){
    audioRef.current.play();
   }

   return ()=>{
    audioRef.current.pause();
   }
   
  },[isPlayingAudio]);

  const adjustIslnadForScreenSize = () => {
    let screenScale = null;
    let screenPosition = [0, -6.5, -43];
    let rotation = [0.1, 4.7, 0];

    if (window.innerWidth < 768) {
      screenScale = [1, 1, 1];
    } else {
      screenScale = [1, 1.1, 1.1];
    }
    return [screenScale, screenPosition, rotation];
  };

  const adjustPlaneForScreenSize = () => {
    let screenScale, screenPosition;

    if (window.innerWidth < 768) {
      screenScale = [1, 1, 1];
      screenPosition = [0, -1.5, 0];
    } else {
      screenScale = [3, 3, 3];
      screenPosition = [0, -4, -4];
    }
    return [screenScale, screenPosition];
  };

  const [islandScale, islandPosition, islandRotation] =
    adjustIslnadForScreenSize();

  const [planeScale, planePosition] = adjustPlaneForScreenSize();

  
  return (
    <section className=" w-full h-screen relative ">

    <div className="absolute top-23 left-0 right-0 z-10 flex items-center justify-center ">
      {currentStage && <Homeinfo currentStage={currentStage} />}

    </div>

      <div className=" absolute w-full h-full ">
        <Canvas
          className="w-full h-screen bg-transparent"
          camera={{ near: 0.1, far: 1000 }}
        >
          <Suspense fallback={<Loader />}>
            <directionalLight position={[1, 1, 1]} intensity={3} />
            <ambientLight intensity={0.5} />
            <hemisphereLight
              skyColor="#b1e1ff"
              groundColor="#000000"
              intensity={1}
            />

            <Bird />
            <Sky 
            isRotating={isRotating}
            />
            <Island
              position={islandPosition}
              scale={islandScale}
              rotation={islandRotation}
              isRotating={isRotating}
              setIsRotating={setIsRotating}
              setCurrentStage={setCurrentStage}
            />
            <Plane
              isRotating={isRotating}
              setIsRotating={setIsRotating}
              position={planePosition}
              scale={planeScale}
              rotation={[0, 20.3, 0]}
            />
          </Suspense>
        </Canvas>

        <div className="absolute bottom-3 left-2">
          <img src={isPlayingAudio ? soundon : soundoff} className="w-8 h-8" onClick={()=>{setIsPlayingAudio((prev)=>!prev)}}></img>
        </div>

      </div>
     
    </section>
  );
}

export default Home;
