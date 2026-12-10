import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"

export const styles = StyleSheet.create({
    container: {
        alignItems: "center",
    },
    circle: {
        width: 68,
        height: 68,
        borderRadius: 34,
        backgroundColor: colors.colorSurface,
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 8,
        borderWidth: 1,
        borderColor: colors.colorBorder,
    },
    circleActive: {
        borderColor: colors.colorCyan,
        backgroundColor: colors.colorSurface,
    },
    label: {
        color: colors.colorTextPrimary,
        fontSize: 12,
        fontWeight: "600",
    },
    labelActive: {
        color: colors.colorCyan,
    },
})