import { useState, useEffect } from "react";
import {
    View,
    Text,
    TextInput,
    ScrollView,
    TouchableOpacity,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { colors } from "../../themes/colors";
import { ProductCard } from "../../components/ProductCard";
import { styles } from "./style";

const filterCategories = ["Todos", "Lanches", "Pizzas", "Combos", "Bebidas"];

const productsData = [
    {
        id: "1",
        name: "Smash Duplo Bacon",
        restaurant: "Br Burguer's",
        detail: "2× 120g",
        price: "R$ 32,90",
        category: "Lanches",
        image: require("../../assets/images/smashBurguer.png"),
    },
    {
        id: "2",
        name: "Pizza Pepperoni",
        restaurant: "Pizzaria Hermon",
        detail: "30cm",
        price: "R$ 44,90",
        category: "Pizzas",
        image: require("../../assets/images/pizza.png"),
    },
    {
        id: "3",
        name: "Frango Crispy",
        restaurant: "Crispy House",
        detail: "Porção 400g",
        price: "R$ 39,90",
        category: "Combos",
        image: require("../../assets/images/frangoCrispy.png"),
    },
    {
        id: "4",
        name: "Sushi Mix",
        restaurant: "Haná",
        detail: "16 peças",
        price: "R$ 49,90",
        category: "Combos",
        image: require("../../assets/images/sushi.png"),
    },
    {
        id: "5",
        name: "X-Tudo Especial",
        restaurant: "Br Burguer's",
        detail: "Artesanal",
        price: "R$ 29,90",
        category: "Lanches",
        image: require("../../assets/images/xtudo.png"),
    },
    {
        id: "6",
        name: "Batata Suprema",
        restaurant: "Br Burguer's",
        detail: "Cheddar & Bacon",
        price: "R$ 24,90",
        category: "Combos",
        image: require("../../assets/images/batata.png"),
    },
    {
        id: "7",
        name: "Bokka Clássico",
        restaurant: "Bokka Burger",
        detail: "Blend 160g",
        price: "R$ 27,90",
        category: "Lanches",
        image: require("../../assets/images/hamburger.png"),
    },
    {
        id: "8",
        name: "Suco de Maracujá",
        restaurant: "Tropical Sucos",
        detail: "Natural 500ml",
        price: "R$ 9,90",
        category: "Bebidas",
        image: require("../../assets/images/sucoMaracuja.png"),
    },
];

export function ProductScreen({ navigation, route }) {
    const initialCategory = route?.params?.category || "Todos";
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);

    useEffect(() => {
        if (route?.params?.category) {
            setSelectedCategory(route.params.category);
        }
    }, [route?.params?.category]);

    const filteredProducts = productsData.filter((item) => {
        const matchesCategory =
            selectedCategory === "Todos" || item.category === selectedCategory;

        const query = search.toLowerCase();
        const matchesSearch =
            item.name.toLowerCase().includes(query) ||
            item.restaurant.toLowerCase().includes(query);

        return matchesCategory && matchesSearch;
    });

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    activeOpacity={0.7}
                    onPress={() => navigation.goBack()}
                >
                    <Feather name="arrow-left" size={22} color={colors.colorWhite} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Produtos</Text>
            </View>

            <View style={styles.searchContainer}>
                <Feather
                    name="search"
                    size={16}
                    color={colors.colorTextSecondary}
                    style={styles.searchIcon}
                />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Buscar lanche ou restaurante..."
                    placeholderTextColor={colors.colorTextMuted}
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            <View style={styles.filtersWrapper}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filtersList}
                >
                    {filterCategories.map((category) => {
                        const isActive = selectedCategory === category;

                        return (
                            <TouchableOpacity
                                key={category}
                                style={[
                                    styles.filterPill,
                                    isActive && styles.filterPillActive,
                                ]}
                                activeOpacity={0.8}
                                onPress={() => setSelectedCategory(category)}
                            >
                                <Text
                                    style={[
                                        styles.filterText,
                                        isActive && styles.filterTextActive,
                                    ]}
                                >
                                    {category}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <View style={styles.productsGrid}>
                    {filteredProducts.map((item) => (
                        <ProductCard
                            key={item.id}
                            name={item.name}
                            restaurant={item.restaurant}
                            detail={item.detail}
                            price={item.price}
                            image={item.image}
                            onAdd={() => navigation.navigate("ProductDetail")}
                            onPress={() => navigation.navigate("ProductDetail")}
                        />
                    ))}

                    {filteredProducts.length === 0 && (
                        <Text style={styles.emptyText}>
                            Nenhum produto encontrado.
                        </Text>
                    )}
                </View>
            </ScrollView>
        </View>
    );
}