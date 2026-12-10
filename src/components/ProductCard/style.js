import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    card: {
        width: "48%",
        backgroundColor: colors.colorSurface,
        borderRadius: 8,
        marginBottom: 14,
        overflow: "hidden",
    },
    image: {
        width: "100%",
        height: 110,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        backgroundColor: colors.colorBgDark,
    },
    content: {
        padding: 10,
    },
    name: {
        color: colors.colorWhite,
        fontSize: 14,
        fontWeight: "700",
        marginBottom: 2,
    },
    subtitle: {
        color: colors.colorTextSecondary,
        fontSize: 11,
        marginBottom: 12,
    },
    footer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    price: {
        color: colors.colorWhite,
        fontSize: 14,
        fontWeight: "700",
    },
    addButton: {
        width: 28,
        height: 28,
        borderRadius: 6,
        backgroundColor: colors.colorEmerald,
        justifyContent: "center",
        alignItems: "center",
    },
});