import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
// import { StartScreen } from './src/screens/StartScreen';
//import { HomeScreen } from './src/screens/HomeScreen';
//import { ProductScreen } from './src/screens/ProductScreen';
//import { ProductDetailScreen } from './src/screens/ProductDetailScreen'
import { LoginScreen } from './src/screens/LoginScreen';
import { colors } from './src/themes/colors';

export default function App() {
    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            {/* <StartScreen /> */}
            {/* <HomeScreen /> */}
            {/* <ProductScreen /> */}
            {/* <ProductDetailScreen /> */}
            <LoginScreen />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorBgDark,
    },
});