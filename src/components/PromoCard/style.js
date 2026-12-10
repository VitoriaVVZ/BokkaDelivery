import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"

export const styles = StyleSheet.create({
    card: {
        width: 310,
        backgroundColor: colors.colorSurface,
        borderRadius: 14,
        padding: 16,
        marginRight: 14,
        borderWidth: 1,
        borderColor: colors.colorBorder,
        position: "relative",
    },
    badge: {
        position: "absolute",
        top: 10,
        right: 10,
        backgroundColor: colors.colorPromoRed,
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 6,
        zIndex: 1,
    },
    badgeText: {
        color: colors.colorWhite,
        fontSize: 12,
        fontWeight: "bold",
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    info: {
        flex: 1,
        paddingRight: 8,
    },
    title: {
        color: colors.colorTextPrimary,
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 6,
    },
    description: {
        color: colors.colorTextSecondary,
        fontSize: 12,
        lineHeight: 16,
        marginBottom: 14,
    },
    footer: {
        flexDirection: "row",
        alignItems: "center",
    },
    price: {
        color: colors.colorPriceAmber,
        fontSize: 18,
        fontWeight: "bold",
        marginRight: 12,
    },
    addButton: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: colors.colorEmerald,
        justifyContent: "center",
        alignItems: "center",
    },
    image: {
        width: 105,
        height: 105,
        marginTop: 14,
    },
})