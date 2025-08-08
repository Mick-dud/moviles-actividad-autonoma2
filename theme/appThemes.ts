import { StyleSheet } from "react-native";
import { SECUNDARY_COLOR } from "../src/commons/constants";

export const styles = StyleSheet.create({
    container: {
        backgroundColor: SECUNDARY_COLOR,
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 35,
        marginBottom: 20,
        fontWeight: 'bold',
    },
    image: {
        width: 250,
        height: 250,
        marginBottom: 20,
    },
    input: {
        backgroundColor: '#f2f2f2',       // color suave de fondo
        padding: 12,
        borderRadius: 10,                // bordes redondeados
        fontSize: 16,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#ccc',
    },
    imageF: {
        flex: 1,
        justifyContent: 'center',
    },
});
