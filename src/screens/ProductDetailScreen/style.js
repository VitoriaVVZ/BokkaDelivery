import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorBgDark,
    },
    topSection: {
        height: 280,
        backgroundColor: colors.colorBgDark,
        paddingTop: 48,
        paddingHorizontal: 20,
        justifyContent: "space-between",
    },
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 2,
    },
    iconButton: {
        padding: 4,
    },
    imageWrapper: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingBottom: 16,
    },
    productImage: {
        width: 220,
        height: 185,
    },
    detailsCard: {
        flex: 1,
        backgroundColor: colors.colorSurface,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingTop: 22,
    },
    metaRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
    },
    restaurantBadge: {
        backgroundColor: colors.colorBgDark,
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        marginRight: 10,
    },
    restaurantBadgeText: {
        color: colors.colorCyan,
        fontSize: 11,
        fontWeight: "700",
    },
    metaInfoText: {
        color: colors.colorTextSecondary,
        fontSize: 12,
    },
    titleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
    },
    title: {
        color: colors.colorWhite,
        fontSize: 22,
        fontWeight: "700",
        flex: 1,
        marginRight: 8,
    },
    price: {
        color: colors.colorEmerald,
        fontSize: 20,
        fontWeight: "700",
    },
    ratingRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 14,
    },
    starsGroup: {
        flexDirection: "row",
        marginRight: 8,
        gap: 2,
    },
    ratingScore: {
        color: colors.colorWhite,
        fontSize: 12,
        fontWeight: "700",
        marginRight: 4,
    },
    ratingCount: {
        color: colors.colorTextSecondary,
        fontSize: 12,
    },
    description: {
        color: colors.colorTextSecondary,
        fontSize: 13,
        lineHeight: 19,
        marginBottom: 18,
    },
    divider: {
        height: 1,
        backgroundColor: colors.colorSurfaceHover,
        marginBottom: 16,
    },
    extrasHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
    },
    extrasTitle: {
        color: colors.colorWhite,
        fontSize: 15,
        fontWeight: "700",
    },
    extrasOptional: {
        color: colors.colorTextSecondary,
        fontSize: 12,
    },
    extraRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 14,
    },
    extraLeft: {
        flexDirection: "row",
        alignItems: "center",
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
        marginRight: 12,
    },
    checkboxActive: {
        backgroundColor: colors.colorEmerald,
        borderColor: colors.colorEmerald,
    },
    extraName: {
        color: colors.colorTextPrimary,
        fontSize: 13,
    },
    extraPrice: {
        color: colors.colorTextSecondary,
        fontSize: 13,
    },
    footer: {
        backgroundColor: colors.colorBgDark,
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 24,
    },
});