import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorBackground,
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    logoContainer: {
        alignItems: "center",
        marginBottom: 16,
    },
    logo: {
        width: 300,
        height: 250,
    },
    label: {
        color: colors.colorTextPrimary,
        fontSize: 14,
        fontWeight: "600",
        marginBottom: 6,
        marginTop: 12,
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.colorSurface,
        borderRadius: 10,
        paddingHorizontal: 14,
        height: 50,
    },
    icon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        color: colors.colorTextPrimary,
        fontSize: 15,
    },
    forgotPasswordButton: {
        alignSelf: "flex-end",
        marginTop: 10,
    },
    forgotPasswordText: {
        color: colors.colorCyan,
        fontSize: 13,
        fontWeight: "600",
    },
    footer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 30,
    },
    footerText: {
        color: colors.colorTextSecondary,
        fontSize: 13,
    },
    registerText: {
        color: colors.colorCyan,
        fontSize: 13,
        fontWeight: "bold",
    },
})