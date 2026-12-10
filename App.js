import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Routes } from './src/routes';
import { colors } from './src/themes/colors';

export default function App() {
    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <Routes />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorBgDark,
    },
});