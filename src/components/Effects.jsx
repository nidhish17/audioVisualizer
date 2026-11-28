import {useCanvas} from "../hooks/CanvasContext.js";
import {useEffect, useRef, useState} from "react";
import CanvasBalls from "../visualizer/effects/CanvasBalls.js";
import SpectrumAnalyzer from "../visualizer/effects/SpectrumAnalyzer.js";


const AVAILABLE_EFFECTS = [
    {name: "spectrum", dp: "SP"},
    {name: "balls", dp: "B"},
    {name: "inverted_saw", dp: "SI"}
]


function Effects({audioAnalyzer, audioStatus}) {
    const [currentEffect, setCurrentEffect] = useState("spectrum");
    const effectRef = useRef(null);

    useEffect(() => {
        if (audioStatus === "playing") onPlayAudio();
        if (audioStatus === "paused" || audioStatus === "ended") stopEffect();
    }, [audioStatus]);

    const myCanvas = useCanvas();
    
    const handleEffect = function (audioEffect) {
        if (!myCanvas.canvasRef.current) return;
        switch (audioEffect) {
            case "spectrum":
                return new SpectrumAnalyzer(audioAnalyzer.current.getAnalyzer(), myCanvas.canvasRef.current);
            case "balls":
                return new CanvasBalls(audioAnalyzer.current.getAnalyzer(), myCanvas.canvasRef.current);
        }
    }

    const initEffect = function () {
        try {
            effectRef.current = handleEffect("spectrum");
            console.log("effectRef was initalized");
        } catch (err) {
            console.error("Something went wrong, couldn't initalize effect", err);
        }
    }

    const onPlayAudio = function () {
        console.log(effectRef);
        if (!audioAnalyzer.current) {
            console.log("No audioAnalyzer");
            return;
        }

        if (!effectRef.current) initEffect();

        try {
            // the stop here is crucial to cancel the AnimationFrame if exists else many update functions will be created, lagging the browser and impacting performance
            effectRef.current.stop();
            effectRef.current.update();
        } catch (err) {
            console.log("Error calling the update function on the effect: ", err);
        }

    }

    const stopEffect = function () {
        effectRef.current.audioPaused();
    }

    const handleEffectChange = function (effect) {
        if (effectRef.current) {
            console.log("Current effect is present");
            console.log("the effect passed was ", effect);
            effectRef.current.stop();

            setCurrentEffect(effect);
            effectRef.current = handleEffect(effect);
            if (!(audioStatus === "paused") && !(audioStatus === "ended")) {
                effectRef.current.update();
            }
        }
    }


    return (
        <div className="space-y-2">
            <p className="text-xl font-thin text-center">{currentEffect}</p>
            <div className="flex flex-wrap gap-2">
                {AVAILABLE_EFFECTS.map((effect) => (
                    <button
                        key={effect.dp}
                        className="p-4 rounded-md bg-rose-500 font-bold cursor-pointer aspect-square size-12 flex items-center justify-center"
                        title={effect.name}
                        onClick={() => handleEffectChange(effect.name)}
                    >
                        <span>{effect.dp}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default Effects;

/*

*/

