import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
// import { StartScreen } from './src/screens/StartScreen';
import { NovaTela } from './src/screens/NovaTela'; // <- importe a nova tela aqui
import { colors } from './src/themes/colors';

export default function App() {
    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            {/* <StartScreen /> */}
            <NovaTela />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorBgDark,
    },
});
