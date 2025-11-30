import {useMemo, useState} from "react";
import MedianControls from "./MedianControls";

function medianA(a: number, b: number, c: number): number | null {
    if (a <= 0 || b <= 0 || c <= 0) return null;
    return 0.5 * Math.sqrt(2*b*b + 2*c*c - a*a);
}

export default function MedianContainer() {

    const [a, setA] = useState("");
    const [b, setB] = useState("");
    const [c, setC] = useState("");

    const med = useMemo(() => {
        const na = Number(a);
        const nb = Number(b);
        const nc = Number(c);
        return isNaN(na) || isNaN(nb) || isNaN(nc)
            ? null
            : medianA(na, nb, nc);
    }, [a,b,c]);

    return (
        <MedianControls
            a={a}
            b={b}
            c={c}
            onChangeA={setA}
            onChangeB={setB}
            onChangeC={setC}
            median={med}
        />
    );
}
