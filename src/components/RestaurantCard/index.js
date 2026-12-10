import { Image, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "../../themes/colors";
import { styles } from "./style";

export const RestaurantCard = ({
    name,
    category,
    deliveryTime,
    deliveryFee,
    rating,
    logo,
    onPress,
}) => {
    const isFree = deliveryFee === "Grátis" || deliveryFee === "Entrega Grátis";

    return (
        <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
            {logo ? (
                <Image source={logo} style={styles.logo} resizeMode="cover" />
            ) : (
                <View style={styles.logo} />
            )}

            <View style={styles.info}>
                <View style={styles.headerRow}>
                    <Text style={styles.name} numberOfLines={1}>
                        {name}
                    </Text>

                    <View style={styles.ratingBadge}>
                        <MaterialCommunityIcons
                            name="star"
                            size={12}
                            color={colors.colorStarYellow}
                        />
                        <Text style={styles.ratingText}>{rating}</Text>
                    </View>
                </View>

                <Text style={styles.category} numberOfLines={1}>
                    {category} • {deliveryTime}
                </Text>

                <View style={[styles.feeBadge, !isFree && styles.feeBadgePaid]}>
                    <Text style={[styles.feeText, !isFree && styles.feeTextPaid]}>
                        {deliveryFee === "Grátis" ? "Entrega Grátis" : deliveryFee}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};