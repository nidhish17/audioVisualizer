class MyAudioAnalyzer {
    constructor(audioEle, fftSize=2048) {
        this.audioEle = audioEle;
        this.fftSize = fftSize;

        this.connectAudio();
    }

    connectAudio() {
        if (!this.audioEle.src) throw new Error("Please specify audio file and try again");

        const audioContext = new AudioContext();
        const audioSource = audioContext.createMediaElementSource(this.audioEle);
        // this.audioEle.play();

        const analyzer = audioContext.createAnalyser();
        audioSource.connect(analyzer);
        analyzer.connect(audioContext.destination);

        this.analyzer = analyzer;
        this.frequencyBinCount = analyzer.frequencyBinCount;
    }

    getAnalyzer() {
        return {analyzer: this.analyzer, frequencyBinCount: this.frequencyBinCount};
    }

}

export default MyAudioAnalyzer;