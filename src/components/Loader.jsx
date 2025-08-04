import { Html } from "@react-three/drei";

function Loader() {
  return (
    <Html fullscreen>
      <div className="w-screen h-screen flex justify-center items-center bg-transparent">
        <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    </Html>
  );
}

export default Loader;
