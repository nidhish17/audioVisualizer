import {useEffect, useRef, useState} from "react";
import Marquee from "react-fast-marquee";

function SmartMarquee({text}) {

    const [shouldScroll, setShouldScroll] = useState(false);
    const marqueeContainer = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        if (marqueeContainer.current && textRef.current) {
            const containerWidth = marqueeContainer.current.offsetWidth;
            const textWidth = textRef.current.scrollWidth;

            if (textWidth > containerWidth) {
                setShouldScroll(true);
            } else {
                setShouldScroll(false);
            }
        }
    }, [text]);


    return (
        <div ref={marqueeContainer} className="w-full text-nowrap overflow-x-hidden text-center">
            <p className="opacity-0 absolute pointer-events-none" ref={textRef}>{text}</p>
            {shouldScroll ? (
                <Marquee>
                    <p className="font-thin text-lg pr-10">{text}</p>
                </Marquee>
            ) : (
                <p className="font-thin text-lg px-2">{text}</p>
            )}

        </div>
    );
}

export default SmartMarquee;

/*
    This component handles scrolling of text if the text is long enough and doesn't fit in its parent container then
    it just scrolls the text other way around if the text given is not long then it just displays the text no scrolling or
    the marquee effect!
*/

