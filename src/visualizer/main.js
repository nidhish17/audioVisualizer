import {getAudioEle, getCanvasEle} from "./domSelects.js";
import MyAudioAnalyzer from "./audioSetup.js";


window.addEventListener("DOMContentLoaded", () => {
    console.log("executing js file");
    const canvas = getCanvasEle();
    const audioEle = getAudioEle();
    if (!audioEle.src) return;

    const audioAnalyzer = new MyAudioAnalyzer(audioEle);
});


