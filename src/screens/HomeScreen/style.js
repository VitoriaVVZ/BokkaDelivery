import { StyleSheet } from "react-native"
import { colors } from "../../themes/colors"

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.colorBgDark,
    },
    contentContainer: {
        paddingTop: 50,
        paddingHorizontal: 20,
        paddingBottom: 30,
    },
    sectionTitle: {
        color: colors.colorTextPrimary,
        fontSize: 20,
        fontWeight: "bold",
        marginTop: 18,
        marginBottom: 12,
    },
    promoList: {
        flexGrow: 0,
    },
    categoriesRow: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    restaurantsGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
    },
})
