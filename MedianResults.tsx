import {Text} from "react-native";
import styles from "./styles";

type Props = {
    median: number | null;
};

export default function MedianResult({median}: Props) {
    return (
        <Text style={styles.result}>
            {median === null ? "Введите данные" : `Медиана: ${median.toFixed(4)}`}
        </Text>
    );
}
