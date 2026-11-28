import Effects from "./Effects.jsx";
import AudioConfiguration from "./AudioConfiguration.jsx";
import {useRef, useState} from "react";

function Studio() {

    const audioAnalyzerRef = useRef(null);
    const [audioStatus, setAudioStatus] = useState("idle");


    return (
        <div className="w-full flex flex-col items-center justify-between gap-y-3 border border-red-400">

            <AudioConfiguration analyzerRef={audioAnalyzerRef} onStatusChange={setAudioStatus} />

            <Effects audioAnalyzer={audioAnalyzerRef} audioStatus={audioStatus} />

        </div>
    );
}

export default Studio;

/*

*/

