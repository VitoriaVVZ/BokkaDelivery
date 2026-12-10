import { useState } from "react"
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native"
import { Feather } from "@expo/vector-icons"
import { ButtonPrimary } from "../../components/ButtonPrimary"
import { colors } from "../../themes/colors"
import logo from "../../assets/images/BokkaLogo.png"
import { styles } from "./style"

export const StartScreen = ({ navigation }) => {
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    function handleLogin() {
        navigation.navigate("Home")
    }

    return (
        <View style={styles.container}>
            
            <View style={styles.logoContainer}>
                <Image source={logo} style={styles.logo} resizeMode="contain" />
            </View>

            <Text style={styles.label}>E-mail</Text>
            <View style={styles.inputContainer}>
                <Feather name="mail" size={18} color={colors.colorTextSecondary} style={styles.icon} />
                <TextInput
                    style={styles.input}
                    placeholder="seuemail@email.com"
                    placeholderTextColor={colors.colorTextMuted}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>

            <Text style={styles.label}>Senha</Text>
            <View style={styles.inputContainer}>
                <Feather name="lock" size={18} color={colors.colorTextSecondary} style={styles.icon} />
                <TextInput
                    style={styles.input}
                    placeholder="••••••••"
                    placeholderTextColor={colors.colorTextMuted}
                    secureTextEntry
                    value={senha}
                    onChangeText={setSenha}
                />
            </View>

            <TouchableOpacity style={styles.forgotPasswordButton}>
                <Text style={styles.forgotPasswordText}>Esqueci minha senha</Text>
            </TouchableOpacity>

            <ButtonPrimary title="Entrar" onPress={handleLogin} />

            <View style={styles.footer}>
                <Text style={styles.footerText}>Não tem uma conta? </Text>
                <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                    <Text style={styles.registerText}>Cadastre-se</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}
