import {View} from "react-native";
import MedianInputs from "./MedianInputs";
import MedianResult from "./MedianResults";
import styles from "./styles";

type Props = {
    a: string;
    b: string;
    c: string;
    onChangeA: (v: string) => void;
    onChangeB: (v: string) => void;
    onChangeC: (v: string) => void;
    median: number | null;
};

export default function MedianControls({
                                           a,b,c,
                                           onChangeA,onChangeB,onChangeC,
                                           median
                                       }: Props) {

    return (
        <View style={styles.controls}>
            <MedianInputs
                a={a}
                b={b}
                c={c}
                onChangeA={onChangeA}
                onChangeB={onChangeB}
                onChangeC={onChangeC}
            />
            <MedianResult median={median}/>
        </View>
    );
}
