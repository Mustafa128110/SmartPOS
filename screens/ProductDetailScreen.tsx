import React, { useRef } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Alert,
} from "react-native";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

export default function ProductDetailScreen({ route, navigation }: any) {
  const { product } = route.params;
  const { addToCart } = useCart();
  const { theme } = useTheme();
  const btnScale = useRef(new Animated.Value(1)).current;

  const pressIn = () =>
    Animated.spring(btnScale, { toValue: 0.96, useNativeDriver: true }).start();
  const pressOut = () =>
    Animated.spring(btnScale, { toValue: 1, useNativeDriver: true }).start();

  const handleAdd = () => {
    addToCart(product);
    Alert.alert("✅ Added to Cart", product.title.substring(0, 40) + "...");
  };

  const stars = Math.round(product.rating.rate);
  const s = styles(theme);

  return (
    <View style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={s.imgContainer}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={s.backBtn}
          >
            <Text style={s.backIcon}>←</Text>
          </TouchableOpacity>

          <Image
            source={{ uri: product.image }}
            style={s.img}
            resizeMode="contain"
          />
        </View>

        <View style={s.content}>
          <View style={s.catRow}>
            <View style={s.catBadge}>
              <Text style={s.catText}>{product.category}</Text>
            </View>
          </View>

          <Text style={s.title}>{product.title}</Text>

          <View style={s.ratingRow}>
            <Text style={s.stars}>
              {"★".repeat(stars)}
              {"☆".repeat(5 - stars)}
            </Text>

            <Text style={s.ratingNum}>{product.rating.rate}</Text>
            <Text style={s.ratingCount}>({product.rating.count} reviews)</Text>
          </View>

          <Text style={s.price}>${product.price.toFixed(2)}</Text>

          <View style={s.divider} />

          <Text style={s.descHead}>About this product</Text>
          <Text style={s.desc}>{product.description}</Text>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>

      <View style={s.footer}>
        <View style={s.priceWrap}>
          <Text style={s.footerLabel}>Price</Text>
          <Text style={s.footerPrice}>${product.price.toFixed(2)}</Text>
        </View>

        <Animated.View
          style={[s.btnWrap, { transform: [{ scale: btnScale }] }]}
        >
          <TouchableOpacity
            style={s.btn}
            onPress={handleAdd}
            onPressIn={pressIn}
            onPressOut={pressOut}
            activeOpacity={1}
          >
            <Text style={s.btnText}>🛒 Add to Cart</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = (t: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: t.bg,
    },

    imgContainer: {
      backgroundColor: "#fff",
      height: 280,
      alignItems: "center",
      justifyContent: "center",
    },

    backBtn: {
      position: "absolute",
      top: 52,
      left: 16,
      zIndex: 10,
      width: 40,
      height: 40,
      borderRadius: 12,
      backgroundColor: t.card,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: t.cardBorder,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },

    backIcon: {
      fontSize: 18,
      color: t.text,
    },

    img: {
      width: "70%",
      height: "70%",
    },

    content: {
      padding: 20,
    },

    catRow: {
      marginBottom: 10,
    },

    catBadge: {
      alignSelf: "flex-start",
      backgroundColor: t.primary + "18",
      paddingHorizontal: 12,
      paddingVertical: 4,
      borderRadius: 20,
    },

    catText: {
      color: t.primary,
      fontSize: 12,
      fontWeight: "700",
      textTransform: "capitalize",
    },

    title: {
      color: t.text,
      fontSize: 20,
      fontWeight: "700",
      lineHeight: 28,
      marginBottom: 12,
    },

    ratingRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 12,
    },

    stars: {
      color: "#f59e0b",
      fontSize: 16,
      marginRight: 6,
    },

    ratingNum: {
      color: t.text,
      fontWeight: "700",
      fontSize: 14,
      marginRight: 4,
    },

    ratingCount: {
      color: t.textMuted,
      fontSize: 13,
    },

    price: {
      color: t.primary,
      fontSize: 32,
      fontWeight: "800",
      marginBottom: 16,
    },

    divider: {
      height: 1,
      backgroundColor: t.inputBorder,
      marginBottom: 16,
    },

    descHead: {
      color: t.text,
      fontSize: 15,
      fontWeight: "700",
      marginBottom: 8,
    },

    desc: {
      color: t.textSecondary,
      fontSize: 14,
      lineHeight: 22,
    },

    footer: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: t.card,
      borderTopWidth: 1,
      borderColor: t.cardBorder,
      padding: 16,
      paddingBottom: 28,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: -4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
    },

    priceWrap: {
      flex: 1,
    },

    footerLabel: {
      color: t.textMuted,
      fontSize: 12,
    },

    footerPrice: {
      color: t.text,
      fontSize: 22,
      fontWeight: "800",
    },

    btnWrap: {
      flex: 1.5,
    },

    btn: {
      backgroundColor: t.primary,
      padding: 16,
      borderRadius: 16,
      alignItems: "center",
      shadowColor: t.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 6,
    },

    btnText: {
      color: "#fff",
      fontWeight: "700",
      fontSize: 15,
    },
  });
