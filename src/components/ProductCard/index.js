import { Image, Text, TouchableOpacity, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../../themes/colors";
import { styles } from "./style";

export const ProductCard = ({ name, restaurant, detail, price, image, onAdd, onPress }) => {
    return (
        <TouchableOpacity style={styles.card} activeOpacity={0.85} onPress={onPress}>
            <Image source={image} style={styles.image} resizeMode="cover" />

            <View style={styles.content}>
                <Text style={styles.name} numberOfLines={1}>
                    {name}
                </Text>

                <Text style={styles.subtitle} numberOfLines={1}>
                    {restaurant} • {detail}
                </Text>

                <View style={styles.footer}>
                    <Text style={styles.price}>{price}</Text>

                    <TouchableOpacity
                        style={styles.addButton}
                        activeOpacity={0.8}
                        onPress={onAdd}
                    >
                        <Feather name="plus" size={16} color={colors.colorWhite} />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};