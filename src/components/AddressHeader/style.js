import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"

export const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
    },
    label: {
        color: colors.colorTextSecondary,
        fontSize: 12,
        marginBottom: 4,
    },
    addressButton: {
        flexDirection: "row",
        alignItems: "center",
    },
    addressText: {
        color: colors.colorCyan,
        fontSize: 15,
        fontWeight: "bold",
    },
    icon: {
        marginLeft: 4,
    },
})