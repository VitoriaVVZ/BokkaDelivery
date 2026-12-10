import { StyleSheet } from "react-native";
import { colors } from "../../themes/colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorBgDark,
        paddingTop: 48,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    backButton: {
        marginRight: 12,
        padding: 2,
    },
    headerTitle: {
        color: colors.colorWhite,
        fontSize: 20,
        fontWeight: "700",
    },
    searchContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.colorSurface,
        borderWidth: 1,
        borderColor: colors.colorSurfaceHover,
        borderRadius: 10,
        height: 44,
        marginHorizontal: 20,
        paddingHorizontal: 14,
        marginBottom: 16,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        color: colors.colorTextPrimary,
        fontSize: 14,
    },
    filtersWrapper: {
        marginBottom: 18,
    },
    filtersList: {
        paddingLeft: 20,
        paddingRight: 12,
    },
    filterPill: {
        backgroundColor: colors.colorSurface,
        paddingHorizontal: 16,
        paddingVertical: 7,
        borderRadius: 20,
        marginRight: 8,
    },
    filterPillActive: {
        backgroundColor: colors.colorCyan,
    },
    filterText: {
        color: colors.colorTextSecondary,
        fontSize: 12,
        fontWeight: "600",
    },
    filterTextActive: {
        color: colors.colorBgDark,
        fontWeight: "700",
    },
    scrollContent: {
        paddingBottom: 32,
    },
    productsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        paddingHorizontal: 20,
    },
    emptyText: {
        color: colors.colorTextSecondary,
        fontSize: 14,
        textAlign: "center",
        marginTop: 32,
        width: "100%",
    },
});