import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorBgDark,
    },
    topHeader: {
        paddingTop: 48,
        paddingHorizontal: 20,
        paddingBottom: 24,
    },
    backButton: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: colors.colorSurface,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
    },
    title: {
        color: colors.colorWhite,
        fontSize: 26,
        fontWeight: "700",
        marginBottom: 6,
    },
    subtitle: {
        color: colors.colorTextSecondary,
        fontSize: 13,
    },
    formCard: {
        flex: 1,
        backgroundColor: colors.colorSurface,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingTop: 24,
    },
    scrollContent: {
        paddingBottom: 30,
    },
    inputGroup: {
        marginBottom: 16,
    },
    label: {
        color: colors.colorTextPrimary,
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 8,
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.colorBgDark,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.colorSurfaceHover,
        paddingHorizontal: 14,
        height: 48,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        color: colors.colorWhite,
        fontSize: 14,
    },
    termsRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 4,
        marginBottom: 22,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 5,
        borderWidth: 1.5,
        borderColor: colors.colorSurfaceHover,
        backgroundColor: colors.colorBgDark,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 10,
    },
    checkboxActive: {
        backgroundColor: colors.colorEmerald,
        borderColor: colors.colorEmerald,
    },
    termsText: {
        color: colors.colorTextSecondary,
        fontSize: 12,
        flex: 1,
    },
    termsLink: {
        color: colors.colorCyan,
        fontWeight: "700",
    },
    footerRow: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 44,
    },
    footerText: {
        color: colors.colorTextSecondary,
        fontSize: 13,
    },
    footerLink: {
        color: colors.colorCyan,
        fontSize: 13,
        fontWeight: "700",
        marginLeft: 4,
    },
});