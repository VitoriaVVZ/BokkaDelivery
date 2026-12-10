import { Text, TouchableOpacity, View } from "react-native"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { colors } from "../../themes/colors"
import { styles } from "./style"

export const CategoryItem = ({ iconName, label, isActive, onPress }) => {
    return (
        <TouchableOpacity style={styles.container} activeOpacity={0.7} onPress={onPress}>
            <View style={[styles.circle, isActive && styles.circleActive]}>
                <MaterialCommunityIcons
                    name={iconName}
                    size={28}
                    color={colors.colorTextPrimary}
                />
            </View>
            <Text style={[styles.label, isActive && styles.labelActive]}>{label}</Text>
        </TouchableOpacity>
    )
}