function colorStyle({styleType, freqVal}) {
    switch (styleType) {
        case "ge200":
            return freqVal > 200 ? "red" : "white";
        case "hue":
            const hue = Math.max(0, 120 - (freqVal / 255) * 120);
            return `hsl(${hue}, 100%, 50%)`
    }
}

const getUrlFilename = function (source) {
    if (source && source.includes(".mp3")) {
        const audioUrl = new URL(source);
        const pathname = audioUrl.pathname;
        const filename = pathname.substring(pathname.lastIndexOf("/")+1);
        console.log(filename);
        return filename;
    }
}

export const MAX_CANVAS_WIDTH = 7680, MAX_CANVAS_HEIGHT = 7680;

export {colorStyle, getUrlFilename};