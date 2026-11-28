import CanvasVisualizer from "./canvasVisualizer.js";
import {colorStyle} from "../../utils.js";

class SpectrumAnalyzer extends CanvasVisualizer {
    constructor(analyzerNode, canvas, barWidth=10) {
        super(analyzerNode, canvas);
        this.barWidth = barWidth;
    }

    animate(frequencyDataArr, frequencyBinCount) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        let barPos = 0;
        for (let data=0; data < frequencyBinCount; data++) {
            const freqVal = frequencyDataArr[data];
            const barHeight = freqVal * 3;
            this.ctx.fillStyle = colorStyle({styleType: "hue", freqVal: freqVal});
            this.ctx.fillRect(barPos, this.canvas.height - barHeight, this.barWidth, barHeight);
            barPos += this.barWidth + 2; // spacing of 2
        }
    }

    setBarWidth(newBarWidth) {
        this.barWidth = newBarWidth;
    }

}

export default SpectrumAnalyzer;