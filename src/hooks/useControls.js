import { useEffect, useRef } from "react";

export function useControls() {
    const keys = useRef({
        w: false,
        s: false,
        a: false,
        d: false,
        space: false,
    });

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key.toLowerCase() === "w") keys.current.w = true;
            if (e.key.toLowerCase() === "s") keys.current.s = true;
            if (e.key.toLowerCase() === "a") keys.current.a = true;
            if (e.key.toLowerCase() === "d") keys.current.d = true;
            if (e.code === "Space") keys.current.space = true;
        };

        const handleKeyUp = (e) => {
            if (e.key.toLowerCase() === "w") keys.current.w = false;
            if (e.key.toLowerCase() === "s") keys.current.s = false;
            if (e.key.toLowerCase() === "a") keys.current.a = false;
            if (e.key.toLowerCase() === "d") keys.current.d = false;
            if (e.code === "Space") keys.current.space = false;
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
        };
    }, []);

    return keys;
}
