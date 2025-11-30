import {TextInput, View} from "react-native";
import styles from "./styles";

type Props = {
    a: string;
    b: string;
    c: string;
    onChangeA: (v: string) => void;
    onChangeB: (v: string) => void;
    onChangeC: (v: string) => void;
};

export default function MedianInputs({a,b,c,onChangeA,onChangeB,onChangeC}: Props) {
    return (
        <View>
            <TextInput
                placeholder="a"
                keyboardType="numeric"
                style={styles.input}
                value={a}
                onChangeText={onChangeA}
            />
            <TextInput
                placeholder="b"
                keyboardType="numeric"
                style={styles.input}
                value={b}
                onChangeText={onChangeB}
            />
            <TextInput
                placeholder="c"
                keyboardType="numeric"
                style={styles.input}
                value={c}
                onChangeText={onChangeC}
            />
        </View>
    );
}
