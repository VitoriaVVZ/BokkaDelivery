import { Text, TouchableOpacity, View } from "react-native"
import { Feather } from "@expo/vector-icons"
import { colors } from "../../themes/colors"
import { styles } from "./style"

export const AddressHeader = ({ address, onPress }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>Entrega em</Text>

            <TouchableOpacity style={styles.addressButton} activeOpacity={0.7} onPress={onPress}>
                <Text style={styles.addressText}>{address}</Text>
                <Feather name="chevron-down" size={18} color={colors.colorCyan} style={styles.icon} />
            </TouchableOpacity>
        </View>
    )
}