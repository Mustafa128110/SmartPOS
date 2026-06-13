import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { Product } from "../types";
import { useTheme } from "../context/ThemeContext";

interface StockItem extends Product {
  stock: number;
  visible: boolean;
}

export default function StockScreen() {
  const [items, setItems] = useState<StockItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { theme: t } = useTheme();
  const s = styles(t);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((r) => r.json())
      .then((data: Product[]) => {
        setItems(
          data.map((p) => ({
            ...p,
            stock: Math.floor(Math.random() * 50) + 5,
            visible: true,
          })),
        );
        setLoading(false);
      });
  }, []);

  const toggleVisible = (id: number) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, visible: !i.visible } : i)),
    );

  const stockColor = (n: number) =>
    n > 20 ? t.accent : n > 10 ? t.warning : t.danger;
  const stockLabel = (n: number) =>
    n > 20 ? "In Stock" : n > 10 ? "Low Stock" : "Critical";

  if (loading)
    return (
      <View
        style={[
          s.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator size="large" color={t.primary} />
      </View>
    );

  return (
    <View style={s.container}>
      <View style={s.header}>
        <Text style={s.headerTitle}>Stock Management</Text>
        <Text style={s.headerSub}>{items.length} products</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <View style={[s.card, !item.visible && s.hidden]}>
            <View style={s.imgWrap}>
              <Image
                source={{ uri: item.image }}
                style={s.img}
                resizeMode="contain"
              />
            </View>

            <View style={s.info}>
              <Text style={s.name} numberOfLines={2}>
                {item.title}
              </Text>

              <View style={s.stockRow}>
                <View
                  style={[s.dot, { backgroundColor: stockColor(item.stock) }]}
                />

                <Text style={[s.stockLabel, { color: stockColor(item.stock) }]}>
                  {stockLabel(item.stock)}
                </Text>

                <Text style={s.stockNum}>{item.stock} units</Text>
              </View>

              <View style={s.bar}>
                <View
                  style={[
                    s.barFill,
                    {
                      width: `${Math.min(item.stock * 2, 100)}%` as any,
                      backgroundColor: stockColor(item.stock),
                    },
                  ]}
                />
              </View>
            </View>

            <TouchableOpacity
              onPress={() => toggleVisible(item.id)}
              style={s.eye}
            >
              <Text style={{ fontSize: 20 }}>{item.visible ? "👁️" : "🙈"}</Text>
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ padding: 12, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      />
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
      paddingHorizontal: 20,
      paddingTop: 54,
      paddingBottom: 16,
      backgroundColor: t.headerBg,
    },

    headerTitle: {
      color: t.text,
      fontSize: 22,
      fontWeight: "800",
    },

    headerSub: {
      color: t.textSecondary,
      fontSize: 13,
      marginTop: 2,
    },

    card: {
      flexDirection: "row",
      backgroundColor: t.card,
      borderRadius: 18,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: t.cardBorder,
      alignItems: "center",
      shadowColor: t.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    },

    hidden: {
      opacity: 0.35,
    },

    imgWrap: {
      width: 72,
      height: 72,
      backgroundColor: "#fff",
      borderRadius: 14,
      margin: 10,
      alignItems: "center",
      justifyContent: "center",
    },

    img: {
      width: 52,
      height: 52,
    },

    info: {
      flex: 1,
      paddingVertical: 12,
      paddingRight: 8,
    },

    name: {
      color: t.text,
      fontSize: 13,
      fontWeight: "600",
      marginBottom: 6,
      lineHeight: 18,
    },

    stockRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 6,
    },

    dot: {
      width: 7,
      height: 7,
      borderRadius: 4,
      marginRight: 6,
    },

    stockLabel: {
      fontSize: 12,
      fontWeight: "700",
      marginRight: 6,
    },

    stockNum: {
      color: t.textMuted,
      fontSize: 12,
    },

    bar: {
      height: 4,
      backgroundColor: t.inputBorder,
      borderRadius: 4,
      overflow: "hidden",
    },

    barFill: {
      height: 4,
      borderRadius: 4,
    },

    eye: {
      padding: 12,
    },
  });
