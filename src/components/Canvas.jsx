import {useEffect} from "react";
import {MAX_CANVAS_WIDTH, MAX_CANVAS_HEIGHT} from "../utils.js";

function Canvas({canvasRef}) {
    useEffect(() => {
        function setCanvasSize() {
            if (canvasRef.current) {
                canvasRef.current.width = Math.min(window.innerWidth, MAX_CANVAS_WIDTH);
                canvasRef.current.height = Math.min(window.innerHeight, MAX_CANVAS_HEIGHT);
            }
        }

        setCanvasSize();

        window.addEventListener("resize", setCanvasSize);

        return () => window.removeEventListener("resize", setCanvasSize);

    }, [canvasRef]);

    return (
        <canvas ref={canvasRef} className="bg-black"></canvas>
    );
}


export default Canvas;

/*

*/

