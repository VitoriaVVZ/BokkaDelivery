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
    logo: {
        width: "100%",
        height: 105,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        backgroundColor: colors.colorBgDark,
    },
    info: {
        padding: 10,
    },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 4,
    },
    name: {
        flex: 1,
        color: colors.colorWhite,
        fontSize: 13,
        fontWeight: "bold",
        marginRight: 6,
    },
    ratingBadge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.colorBgDark,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 6,
    },
    ratingText: {
        color: colors.colorStarYellow,
        fontSize: 11,
        fontWeight: "bold",
        marginLeft: 3,
    },
    category: {
        color: colors.colorTextSecondary,
        fontSize: 11,
        marginBottom: 10,
    },
    feeBadge: {
        alignSelf: "flex-start",
        backgroundColor: colors.colorEmeraldLight,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    feeBadgePaid: {
        backgroundColor: colors.colorSurfaceHover,
    },
    feeText: {
        color: colors.colorEmerald,
        fontSize: 11,
        fontWeight: "700",
    },
    feeTextPaid: {
        color: colors.colorTextSecondary,
    },
});