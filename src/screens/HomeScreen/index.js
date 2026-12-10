import { ScrollView, Text, View } from "react-native"
import { AddressHeader } from "../../components/AddressHeader"
import { PromoCard } from "../../components/PromoCard"
import { CategoryItem } from "../../components/CategoryItem"
import { RestaurantCard } from "../../components/RestaurantCard"
import burger from "../../assets/images/hamburger.png"
import suco from "../../assets/images/sucoMaracuja.png"
import frango from "../../assets/images/frangoCrispy.png"
import hermonLogo from "../../assets/images/Hermon.png"
import botanicoGrillLogo from "../../assets/images/botanicoGrill.png"
import brBurgerLogo from "../../assets/images/BRsBurguer.png"
import hanaLogo from "../../assets/images/Hana.png"
import { styles } from "./style"

export const HomeScreen = () => {
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
        >
            <AddressHeader address="Rua das Flores, 123" />

            <Text style={styles.sectionTitle}>Promoções</Text>

            <ScrollView
                horizontal
                nestedScrollEnabled
                showsHorizontalScrollIndicator={false}
                style={styles.promoList}
            >
                <PromoCard
                    title="Bacon e Cheddar"
                    description="Um clássico cheio de sabor, perfeito para quem ama a crocância do bacon com a cremosidade do cheddar!"
                    price="R$ 29,90"
                    image={burger}
                />
                <PromoCard
                    title="Suco Natural"
                    description="Suco natural da fruta, refrescante e cremoso. Uma explosão de sabor tropical."
                    price="R$ 12,90"
                    image={suco}
                />
                <PromoCard
                    title="Frango Crispy"
                    description="Filé de frango empanado super crocante, queijo cheddar, alface americana, tomate e maionese temperada."
                    price="R$ 26,90"
                    image={frango}
                />
            </ScrollView>

            <Text style={styles.sectionTitle}>Categorias</Text>

            <View style={styles.categoriesRow}>
                <CategoryItem iconName="hamburger" label="Lanches" />
                <CategoryItem iconName="food" label="Combos" />
                <CategoryItem iconName="cup" label="Bebidas" />
                <CategoryItem iconName="ice-cream" label="Sobremesas" />
            </View>

            <Text style={styles.sectionTitle}>Restaurantes</Text>

            <View style={styles.restaurantsGrid}>
                <RestaurantCard
                    name="Hermon"
                    category="Lanches • Grelhados"
                    deliveryTime="25-35 min"
                    deliveryFee="Grátis"
                    rating="4.9"
                    logo={hermonLogo}
                />
                <RestaurantCard
                    name="Botânico Grill"
                    category="Grill • Refeições"
                    deliveryTime="30-40 min"
                    deliveryFee="R$ 5,90"
                    rating="4.8"
                    logo={botanicoGrillLogo}
                />
                <RestaurantCard
                    name="BRBurger"
                    category="Hambúrgueres • Combos"
                    deliveryTime="20-30 min"
                    deliveryFee="Grátis"
                    rating="4.9"
                    logo={brBurgerLogo}
                />
                <RestaurantCard
                    name="Hana"
                    category="Japonesa • Temakis"
                    deliveryTime="30-45 min"
                    deliveryFee="R$ 6,50"
                    rating="4.8"
                    logo={hanaLogo}
                />
            </View>
        </ScrollView>
    )
}
