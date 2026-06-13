import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ActivityIndicator,
  Animated,
  Dimensions,
} from "react-native";
import { Product } from "../types";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

const { width } = Dimensions.get("window");
const CARD_W = (width - 48) / 2;

export default function HomeScreen({ navigation }: any) {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const { addToCart, totalItems, isGrid, toggleLayout } = useCart();
  const { theme } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((r) => r.json())
      .then((data: Product[]) => {
        setProducts(data);
        setFiltered(data);
        setLoading(false);
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();
      });
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(products.filter((p) => p.title.toLowerCase().includes(q)));
  }, [search, products]);

  const s = styles(theme);

  const GridCard = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={s.gridCard}
      onPress={() => navigation.navigate("Detail", { product: item })}
      activeOpacity={0.85}
    >
      <View style={s.imgWrapGrid}>
        <Image
          source={{ uri: item.image }}
          style={s.imgGrid}
          resizeMode="contain"
        />
      </View>

      <View style={s.gridInfo}>
        <Text style={s.gridTitle} numberOfLines={2}>
          {item.title}
        </Text>

        <Text style={s.gridPrice}>${item.price.toFixed(2)}</Text>

        <TouchableOpacity style={s.addBtnGrid} onPress={() => addToCart(item)}>
          <Text style={s.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const ListCard = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={s.listCard}
      onPress={() => navigation.navigate("Detail", { product: item })}
      activeOpacity={0.85}
    >
      <View style={s.imgWrapList}>
        <Image
          source={{ uri: item.image }}
          style={s.imgList}
          resizeMode="contain"
        />
      </View>

      <View style={s.listInfo}>
        <Text style={s.listCat}>{item.category}</Text>
        <Text style={s.listTitle} numberOfLines={2}>
          {item.title}
        </Text>

        <View style={s.listBottom}>
          <Text style={s.listPrice}>${item.price.toFixed(2)}</Text>

          <TouchableOpacity
            style={s.addBtnList}
            onPress={() => addToCart(item)}
          >
            <Text style={s.addBtnText}>+ Add</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={s.container}>
      <View style={s.header}>
        <View>
          <Text style={s.greeting}>Welcome back 👋</Text>
          <Text style={s.headerTitle}>SmartPOS</Text>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate("Cart")}
          style={s.cartBtn}
        >
          <Text style={s.cartIcon}>🛒</Text>
          {totalItems > 0 && (
            <View style={s.badge}>
              <Text style={s.badgeText}>{totalItems}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <View style={s.searchRow}>
        <View style={s.searchWrap}>
          <Text style={s.searchIcon}>🔍</Text>

          <TextInput
            style={s.search}
            placeholder="Search products..."
            placeholderTextColor={theme.textMuted}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        <TouchableOpacity style={s.toggleBtn} onPress={toggleLayout}>
          <Text style={{ fontSize: 18 }}>{isGrid ? "☰" : "⊞"}</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator
          size="large"
          color={theme.primary}
          style={{ marginTop: 60 }}
        />
      ) : (
        <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
          <FlatList
            data={filtered}
            key={isGrid ? "grid" : "list"}
            keyExtractor={(i) => i.id.toString()}
            numColumns={isGrid ? 2 : 1}
            renderItem={({ item }) =>
              isGrid ? <GridCard item={item} /> : <ListCard item={item} />
            }
            contentContainerStyle={{ padding: 12, paddingBottom: 24 }}
            columnWrapperStyle={
              isGrid ? { justifyContent: "space-between" } : undefined
            }
            showsVerticalScrollIndicator={false}
          />
        </Animated.View>
      )}
    </View>
  );
}

const styles = (t: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: t.bg,
    },

    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingTop: 54,
      paddingBottom: 16,
      backgroundColor: t.headerBg,
    },

    greeting: {
      color: t.textSecondary,
      fontSize: 13,
      marginBottom: 2,
    },

    headerTitle: {
      color: t.text,
      fontSize: 22,
      fontWeight: "800",
    },

    cartBtn: {
      width: 44,
      height: 44,
      borderRadius: 14,
      backgroundColor: t.card,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: t.cardBorder,
    },

    cartIcon: {
      fontSize: 20,
    },

    badge: {
      position: "absolute",
      top: -4,
      right: -4,
      backgroundColor: t.danger,
      borderRadius: 8,
      minWidth: 16,
      height: 16,
      alignItems: "center",
      justifyContent: "center",
    },

    badgeText: {
      color: "#fff",
      fontSize: 10,
      fontWeight: "800",
    },

    searchRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 12,
      paddingVertical: 10,
      gap: 8,
    },

    searchWrap: {
      flex: 1,
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: t.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: t.inputBorder,
      paddingHorizontal: 12,
    },

    searchIcon: {
      fontSize: 15,
      marginRight: 6,
    },

    search: {
      flex: 1,
      color: t.text,
      paddingVertical: 12,
      fontSize: 14,
    },

    toggleBtn: {
      width: 44,
      height: 44,
      borderRadius: 14,
      backgroundColor: t.card,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: t.cardBorder,
    },

    gridCard: {
      width: CARD_W,
      backgroundColor: t.card,
      borderRadius: 18,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: t.cardBorder,
      overflow: "hidden",
      shadowColor: t.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 3,
    },

    imgWrapGrid: {
      backgroundColor: "#fff",
      height: 120,
      alignItems: "center",
      justifyContent: "center",
    },

    imgGrid: {
      width: "80%",
      height: "80%",
    },

    gridInfo: {
      padding: 10,
    },

    gridTitle: {
      color: t.text,
      fontSize: 12,
      fontWeight: "600",
      marginBottom: 4,
      lineHeight: 16,
    },

    gridPrice: {
      color: t.primary,
      fontSize: 16,
      fontWeight: "800",
      marginBottom: 8,
    },

    addBtnGrid: {
      backgroundColor: t.primary,
      borderRadius: 10,
      paddingVertical: 7,
      alignItems: "center",
    },

    listCard: {
      flexDirection: "row",
      backgroundColor: t.card,
      borderRadius: 18,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: t.cardBorder,
      overflow: "hidden",
      shadowColor: t.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 3,
    },

    imgWrapList: {
      width: 90,
      backgroundColor: "#fff",
      alignItems: "center",
      justifyContent: "center",
    },

    imgList: {
      width: 70,
      height: 70,
    },

    listInfo: {
      flex: 1,
      padding: 12,
    },

    listCat: {
      color: t.textMuted,
      fontSize: 11,
      textTransform: "capitalize",
      marginBottom: 3,
    },

    listTitle: {
      color: t.text,
      fontSize: 13,
      fontWeight: "600",
      marginBottom: 8,
      lineHeight: 18,
    },

    listBottom: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },

    listPrice: {
      color: t.primary,
      fontSize: 16,
      fontWeight: "800",
    },

    addBtnList: {
      backgroundColor: t.primary,
      borderRadius: 10,
      paddingVertical: 6,
      paddingHorizontal: 14,
    },

    addBtnText: {
      color: "#fff",
      fontSize: 12,
      fontWeight: "700",
    },
  });
