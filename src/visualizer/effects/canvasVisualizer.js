class CanvasVisualizer {
    constructor(analyzerNode, canvas) {
        this.analyzer = analyzerNode;
        this.canvas = canvas;
        this.frequencyDataArr = new Uint8Array(this.analyzer.frequencyBinCount);
        // when the song is paused, so fade the effect slowly instead of clearing the screen abruptly
        // let the audio analyzer fall from 255 to 0 slowly decreasing and animate that until everything is zero then cancel the animation frame
        this.stopping = false;

        console.log(this.canvas);
        this.ctx = this.canvas.getContext("2d");
    }

    audioPaused() {
        this.stopping = true;
    }

    getAnalyzedData() {
        // this.analyzer is an object {analyzer: actualAnalyzer, frequencyBinCount: actualFrequencyBinCount};
        this.analyzer.analyzer.getByteFrequencyData(this.frequencyDataArr);
        return this.frequencyDataArr;
    }

    update = (timestamp) => {
        const frequencyBinCount = this.analyzer.frequencyBinCount;
        const frequencyDataArr = this.getAnalyzedData();
        this.animate(frequencyDataArr, frequencyBinCount);

        // if the audio is paused and all the frequencyBin data is 0 or come to 0 then cancel the animation frame
        if (this.stopping && frequencyDataArr.every(point => point===0)) {
            this.stopping = false;
            this.stop();
            return;
        }

        this.animationId = requestAnimationFrame(this.update);
    }

    stop() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
            console.log("cancellingAnimationFrame");
        }
    }

    animate(frequencyDataArr, frequencyBinCount) {}

}

export default CanvasVisualizer;