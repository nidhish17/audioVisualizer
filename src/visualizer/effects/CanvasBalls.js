import CanvasVisualizer from "./canvasVisualizer.js";
import Ball from "../Ball.js";
import {colorStyle} from "../../utils.js";

class CanvasBalls extends CanvasVisualizer {
    constructor(analyzerNode, canvas) {
        super(analyzerNode, canvas);
        this.ballsArr = [];
    }

    animate(frequencyDataArr, binLen) {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        // has the bass, beats treble...
        const lowerLimit = Math.floor(binLen / 16);
        let energySum=0;
        for (let frequencyDataIdx=0; frequencyDataIdx < lowerLimit; frequencyDataIdx++) {
            const frequencyDataPoint = frequencyDataArr[frequencyDataIdx];
            energySum += frequencyDataPoint;
        }

        const avgEnergy = energySum / lowerLimit;
        this.createBall(avgEnergy);

        for (let ball=this.ballsArr.length-1; ball >= 0; ball--) {
            this.ballsArr[ball].update();
            if (this.ballsArr[ball].ballOutOfCanvas()) {
                this.ballsArr.splice(ball, 1)
            }
        }
    }


    createBall(avgEnergy) {
        const ballSpeed = avgEnergy > 250 ? avgEnergy / 2 : avgEnergy / 16;
        const ballColor = colorStyle({styleType: "hue", freqVal: avgEnergy});
        const ballRadius = (avgEnergy/255) + 3;

        if (avgEnergy > 15) {
            this.ballsArr.push(new Ball(this.ctx, ballSpeed, ballColor, ballRadius, this.effect));
        }
    }

}

export default CanvasBalls;