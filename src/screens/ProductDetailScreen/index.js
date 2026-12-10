import { useState } from "react";
import {
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
} from "react-native";
import { Feather, FontAwesome } from "@expo/vector-icons";
import { colors } from "../../themes/colors";
import { ButtonPrimary } from "../../components/ButtonPrimary";
import { styles } from "./style";

const extrasData = [
    { id: "1", name: "Bacon crocante extra", price: 4.5 },
    { id: "2", name: "Cheddar cremoso extra", price: 4.0 },
    { id: "3", name: "Hambúrguer extra 120g", price: 8.0 },
    { id: "4", name: "Molho especial da casa (pote)", price: 3.0 },
];

export function ProductDetailScreen({ onBack, onAddToCart }) {
    const [isFavorite, setIsFavorite] = useState(false);
    const [selectedExtras, setSelectedExtras] = useState([]);

    const basePrice = 32.9;

    const toggleExtra = (id) => {
        setSelectedExtras((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    const extrasTotal = extrasData
        .filter((item) => selectedExtras.includes(item.id))
        .reduce((sum, item) => sum + item.price, 0);

    const totalPrice = basePrice + extrasTotal;

    const formatBRL = (value) => {
        return `R$ ${value.toFixed(2).replace(".", ",")}`;
    };

    return (
        <View style={styles.container}>
            <View style={styles.topSection}>
                <View style={styles.headerRow}>
                    <TouchableOpacity
                        style={styles.iconButton}
                        activeOpacity={0.7}
                        onPress={onBack}
                    >
                        <Feather name="arrow-left" size={22} color={colors.colorWhite} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.iconButton}
                        activeOpacity={0.7}
                        onPress={() => setIsFavorite(!isFavorite)}
                    >
                        <FontAwesome
                            name={isFavorite ? "heart" : "heart-o"}
                            size={20}
                            color={isFavorite ? colors.colorEmerald : colors.colorWhite}
                        />
                    </TouchableOpacity>
                </View>

                <View style={styles.imageWrapper}>
                    <Image
                        source={require("../../assets/images/Hambúrguer Duplo com Bacon Crocante 1.png")}
                        style={styles.productImage}
                        resizeMode="contain"
                    />
                </View>
            </View>

            <View style={styles.detailsCard}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.metaRow}>
                        <View style={styles.restaurantBadge}>
                            <Text style={styles.restaurantBadgeText}>
                                Br Burguer&apos;s
                            </Text>
                        </View>
                        <Text style={styles.metaInfoText}>
                            • 25-35 min • Entrega Grátis
                        </Text>
                    </View>

                    <View style={styles.titleRow}>
                        <Text style={styles.title}>Smash Duplo Bacon</Text>
                        <Text style={styles.price}>{formatBRL(basePrice)}</Text>
                    </View>

                    <View style={styles.ratingRow}>
                        <View style={styles.starsGroup}>
                            <FontAwesome name="star" size={13} color={colors.colorWarning || "#FBBF24"} />
                            <FontAwesome name="star" size={13} color={colors.colorWarning || "#FBBF24"} />
                            <FontAwesome name="star" size={13} color={colors.colorWarning || "#FBBF24"} />
                            <FontAwesome name="star" size={13} color={colors.colorWarning || "#FBBF24"} />
                            <FontAwesome name="star-half-o" size={13} color={colors.colorWarning || "#FBBF24"} />
                        </View>
                        <Text style={styles.ratingScore}>4.9</Text>
                        <Text style={styles.ratingCount}>(162 avaliações)</Text>
                    </View>

                    <Text style={styles.description}>
                        Dois hambúrgueres artesanais smash de 120g selados na chapa,
                        fatias duplas de queijo cheddar derretido, tiras de bacon
                        crocante defumado, cebola caramelizada e maionese especial da
                        casa no pão brioche tostado.
                    </Text>

                    <View style={styles.divider} />

                    <View style={styles.extrasHeader}>
                        <Text style={styles.extrasTitle}>
                            Adicionar ao seu lanche
                        </Text>
                        <Text style={styles.extrasOptional}>Opcional</Text>
                    </View>

                    {extrasData.map((extra) => {
                        const isChecked = selectedExtras.includes(extra.id);

                        return (
                            <TouchableOpacity
                                key={extra.id}
                                style={styles.extraRow}
                                activeOpacity={0.75}
                                onPress={() => toggleExtra(extra.id)}
                            >
                                <View style={styles.extraLeft}>
                                    <View
                                        style={[
                                            styles.checkbox,
                                            isChecked && styles.checkboxActive,
                                        ]}
                                    >
                                        {isChecked && (
                                            <Feather
                                                name="check"
                                                size={13}
                                                color={colors.colorWhite}
                                            />
                                        )}
                                    </View>
                                    <Text style={styles.extraName}>{extra.name}</Text>
                                </View>

                                <Text style={styles.extraPrice}>
                                    + {formatBRL(extra.price)}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            <View style={styles.footer}>
                <ButtonPrimary
                    title={`Adicionar ${formatBRL(totalPrice)}`}
                    onPress={() =>
                        onAddToCart && onAddToCart({ totalPrice, selectedExtras })
                    }
                />
            </View>
        </View>
    );
}