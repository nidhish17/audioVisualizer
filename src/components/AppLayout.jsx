import Sidebar from "./Sidebar.jsx";
import {RxHamburgerMenu} from "react-icons/rx";
import {useRef, useState} from "react";
import Canvas from "./Canvas.jsx";
import {CanvasContext} from "../hooks/CanvasContext.js";
import Studio from "./Studio.jsx";

function AppLayout() {

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const canvasRef = useRef(null);


    return (
        <CanvasContext.Provider value={{canvasRef: canvasRef}}>
            <main className="">
                <Canvas canvasRef={canvasRef} />
                <Sidebar isSidebarOpen={sidebarOpen} setSidebarState={setSidebarOpen}>
                    <Studio />
                </Sidebar>

                <button onClick={() => setSidebarOpen((prevState) => !prevState)} className="absolute
                 top-4 left-4 rounded bg-gray-500/40 ring cursor-pointer hover:bg-gray-600/40 duration-200 transition-colors px-3 py-1">
                    <RxHamburgerMenu size={28} />
                </button>


            </main>
        </CanvasContext.Provider>

    );
}

export default AppLayout;


/*
    - has sidebar state
    - has canvasRef which it passes down to the canvas element and other components (eventually)
    - has analyzerRef which it passes down to the AudioConfig component and other required components
*/