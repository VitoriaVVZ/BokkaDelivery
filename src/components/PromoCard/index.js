import { Image, Text, TouchableOpacity, View } from "react-native"
import { Feather } from "@expo/vector-icons"
import { colors } from "../../themes/colors"
import { styles } from "./style"

export const PromoCard = ({ title, description, price, image, onAdd }) => {
    return (
        <View style={styles.card}>
            <View style={styles.badge}>
                <Text style={styles.badgeText}>Promo</Text>
            </View>

            <View style={styles.content}>
                <View style={styles.info}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.description} numberOfLines={4}>
                        {description}
                    </Text>

                    <View style={styles.footer}>
                        <Text style={styles.price}>{price}</Text>
                        <TouchableOpacity style={styles.addButton} activeOpacity={0.8} onPress={onAdd}>
                            <Feather name="plus" size={20} color={colors.colorWhite} />
                        </TouchableOpacity>
                    </View>
                </View>

                {image ? (
                    <Image source={image} style={styles.image} resizeMode="contain" />
                ) : null}
            </View>
        </View>
    )
}
