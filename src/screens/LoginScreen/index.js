import { useState } from "react";
import {
    View,
    Text,
    TextInput,
    ScrollView,
    TouchableOpacity,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../../themes/colors";
import { ButtonPrimary } from "../../components/ButtonPrimary";
import { styles } from "./style";

export function LoginScreen({ onBack, onRegister, onGoToLogin }) {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(true);

    return (
        <View style={styles.container}>
            <View style={styles.topHeader}>
                <TouchableOpacity
                    style={styles.backButton}
                    activeOpacity={0.7}
                    onPress={onBack}
                >
                    <Feather name="arrow-left" size={20} color={colors.colorWhite} />
                </TouchableOpacity>

                <Text style={styles.title}>Criar Conta</Text>
                <Text style={styles.subtitle}>
                    Preencha seus dados para pedir seus lanches favoritos.
                </Text>
            </View>

            <View style={styles.formCard}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.scrollContent}
                >
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Nome completo</Text>
                        <View style={styles.inputWrapper}>
                            <Feather
                                name="user"
                                size={17}
                                color={colors.colorTextSecondary}
                                style={styles.inputIcon}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder="Ex: Raphaela Santos"
                                placeholderTextColor={colors.colorTextMuted}
                                value={fullName}
                                onChangeText={setFullName}
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>E-mail</Text>
                        <View style={styles.inputWrapper}>
                            <Feather
                                name="mail"
                                size={17}
                                color={colors.colorTextSecondary}
                                style={styles.inputIcon}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder="seuemail@exemplo.com"
                                placeholderTextColor={colors.colorTextMuted}
                                keyboardType="email-address"
                                autoCapitalize="none"
                                value={email}
                                onChangeText={setEmail}
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Celular / WhatsApp</Text>
                        <View style={styles.inputWrapper}>
                            <Feather
                                name="smartphone"
                                size={17}
                                color={colors.colorTextSecondary}
                                style={styles.inputIcon}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder="(11) 4002-8922"
                                placeholderTextColor={colors.colorTextMuted}
                                keyboardType="phone-pad"
                                value={phone}
                                onChangeText={setPhone}
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Senha</Text>
                        <View style={styles.inputWrapper}>
                            <Feather
                                name="lock"
                                size={17}
                                color={colors.colorTextSecondary}
                                style={styles.inputIcon}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder="••••••••"
                                placeholderTextColor={colors.colorTextMuted}
                                secureTextEntry={!showPassword}
                                value={password}
                                onChangeText={setPassword}
                            />
                            <TouchableOpacity
                                activeOpacity={0.7}
                                onPress={() => setShowPassword(!showPassword)}
                            >
                                <Feather
                                    name={showPassword ? "eye-off" : "eye"}
                                    size={18}
                                    color={colors.colorTextSecondary}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Confirmar senha</Text>
                        <View style={styles.inputWrapper}>
                            <Feather
                                name="lock"
                                size={17}
                                color={colors.colorTextSecondary}
                                style={styles.inputIcon}
                            />
                            <TextInput
                                style={styles.input}
                                placeholder="••••••••"
                                placeholderTextColor={colors.colorTextMuted}
                                secureTextEntry={!showPassword}
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                            />
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.termsRow}
                        activeOpacity={0.75}
                        onPress={() => setAcceptedTerms(!acceptedTerms)}
                    >
                        <View
                            style={[
                                styles.checkbox,
                                acceptedTerms && styles.checkboxActive,
                            ]}
                        >
                            {acceptedTerms && (
                                <Feather
                                    name="check"
                                    size={13}
                                    color={colors.colorWhite}
                                />
                            )}
                        </View>

                        <Text style={styles.termsText}>
                            Concordo com os{" "}
                            <Text style={styles.termsLink}>Termos de Uso</Text> e{" "}
                            <Text style={styles.termsLink}>Privacidade</Text>
                        </Text>
                    </TouchableOpacity>

                    <ButtonPrimary
                        title="Cadastrar"
                        onPress={() =>
                            onRegister &&
                            onRegister({
                                fullName,
                                email,
                                phone,
                                password,
                                confirmPassword,
                                acceptedTerms,
                            })
                        }
                    />

                    <View style={styles.footerRow}>
                        <Text style={styles.footerText}>Já tem uma conta?</Text>
                        <TouchableOpacity activeOpacity={0.7} onPress={onGoToLogin}>
                            <Text style={styles.footerLink}>Entrar</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </View>
        </View>
    );
}