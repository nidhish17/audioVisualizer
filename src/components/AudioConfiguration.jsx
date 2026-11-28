import SmartMarquee from "./SmartMarquee.jsx";
import {useRef, useState} from "react";
import MyAudioAnalyzer from "../visualizer/audioSetup.js";
import {getUrlFilename} from "../utils.js";


// this component is inside the sidebar
function AudioConfiguration({analyzerRef, onStatusChange}) {

    const selectAudioInputRef = useRef(null);
    const audioRef = useRef(null);
    const [audioFileName, setAudioFileName] = useState("");


    const initAnalyzer = function () {
        if (!analyzerRef.current) {
            analyzerRef.current = new MyAudioAnalyzer(audioRef.current);
        }
    }

    const initEffect = function () {
        // this is for the audio that was set using url on site load for that it is the default effect.
        // effectRef.current = handleEffect("spectrum");
    }

    const onPauseAudio = function () {
        // if (effectRef.current) effectRef.current.audioPaused();
    }

    const playAudio = function () {
        const funcName = playAudio.name;
        if (!audioRef.current.src) return;
        if (!analyzerRef.current) {
            initAnalyzer();
            console.log(`${funcName}: There was no Analyzer so initialized analyzer`);
        }

        onStatusChange("playing");
        console.log("play audio fired")
        const audioSrc = audioRef.current?.src;
        const filename = getUrlFilename(audioSrc);
        if (filename) {
            setAudioFileName(filename);
        }
    }

    const handleAudioInput = function (e) {
        const audioFile = e.target.files[0];

        const oldSrc = audioRef.current.src;
        if (oldSrc.startsWith("blob:")) URL.revokeObjectURL(oldSrc);

        setAudioFileName(audioFile?.name || "");
        if (audioRef.current) {
            audioRef.current.src = URL.createObjectURL(audioFile);
            try {
                audioRef.current.play();
            } catch (err) {
                console.log(err);
            }
        }
    }

    const changeBarWidth = function() {
        // if (effectRef.current) {
            // effectRef.current.setBarWidth(20);
        // }
    }


    return (
        <div className="flex flex-col gap-y-3 items-center w-full border">
            <h1 className="font-bold text-2xl capitalize">Audio Configuration</h1>
            <audio
                crossOrigin="anonymous"
                id="mainAudio"
                // src={"https://archive.org/download/aespa-next-level/aespa - Next Level.mp3"}
                src={"https://archive.org/download/evrglw/2019%20Arrival%20Of%20Everglow/EVERGLOW%20%28%EC%97%90%EB%B2%84%EA%B8%80%EB%A1%9C%EC%9A%B0%29%20-%20Bon%20Bon%20Chocolat%20%28%EB%B4%89%EB%B4%89%EC%87%BC%EC%BD%9C%EB%9D%BC%29.mp3"}
                ref={audioRef}
                onPlay={playAudio}
                onPause={() => onStatusChange("paused")}
                onEnded={() => onStatusChange("ended")}
                className="rounded"
                controls
                loop
            >
            </audio>
            {/*<audio crossOrigin="anonymous" id="mainAudio" src={"https://archive.org/download/TheFatRatUnity/TheFatRat - Unity.mp3"} ref={audioRef} onPlay={playAudio} className="rounded" controls></audio>*/}
            {/*<audio crossOrigin="anonymous" id="mainAudio" src={"https://archive.org/download/evrglw/2019%20Arrival%20Of%20Everglow/EVERGLOW%20%28%EC%97%90%EB%B2%84%EA%B8%80%EB%A1%9C%EC%9A%B0%29%20-%20Bon%20Bon%20Chocolat%20%28%EB%B4%89%EB%B4%89%EC%87%BC%EC%BD%9C%EB%9D%BC%29.mp3"} ref={audioRef} onPlay={playAudio} className="rounded" controls></audio>*/}
            <input onChange={handleAudioInput} ref={selectAudioInputRef} type="file" accept="audio/*" hidden/>
            <SmartMarquee text={audioFileName}/>
            <button onClick={() => selectAudioInputRef.current?.click()}
                    className="px-4 py-2 rounded bg-rose-500 hover:bg-rose-600/80 transition-colors duration-200 capitalize font-semibold cursor-pointer">
                select audio
            </button>

        </div>
    );
}

export default AudioConfiguration;


// this component handles taking audio file from the user and setting it to the audio element...;

// ToDo: initilize the audio context / analyzer only once!