import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
} from "react-native";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

export default function CartScreen() {
  const { cart, addToCart, removeFromCart, clearCart, totalPrice, totalItems } =
    useCart();
  const { theme: t } = useTheme();
  const s = styles(t);

  const handleCheckout = () => {
    if (cart.length === 0)
      return Alert.alert("Empty Cart", "Add some products first.");
    Alert.alert(
      "Confirm Checkout",
      `${totalItems} items\nTotal: $${totalPrice.toFixed(2)}`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Confirm & Pay",
          onPress: () => {
            clearCart();
            Alert.alert("✅ Bill Generated!", "Transaction complete.");
          },
        },
      ],
    );
  };

  if (cart.length === 0) {
    return (
      <View style={[s.container, s.empty]}>
        <Text style={{ fontSize: 64, marginBottom: 16 }}>🛒</Text>
        <Text style={s.emptyTitle}>Your cart is empty</Text>
        <Text style={s.emptySub}>Add products from the home screen</Text>
      </View>
    );
  }

  return (
    <View style={s.container}>
      <View style={s.header}>
        <Text style={s.headerTitle}>Your Cart</Text>
        <Text style={s.headerSub}>{totalItems} items</Text>
      </View>

      <FlatList
        data={cart}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <View style={s.card}>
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

              <Text style={s.unitPrice}>${item.price.toFixed(2)} each</Text>

              <View style={s.row}>
                <Text style={s.total}>
                  ${(item.price * item.quantity).toFixed(2)}
                </Text>

                <View style={s.qtyRow}>
                  <TouchableOpacity
                    style={s.qBtn}
                    onPress={() => removeFromCart(item.id)}
                  >
                    <Text style={s.qBtnText}>−</Text>
                  </TouchableOpacity>

                  <Text style={s.qty}>{item.quantity}</Text>

                  <TouchableOpacity
                    style={s.qBtn}
                    onPress={() => addToCart(item)}
                  >
                    <Text style={s.qBtnText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        )}
        contentContainerStyle={{ padding: 12, paddingBottom: 200 }}
        showsVerticalScrollIndicator={false}
      />

      <View style={s.footer}>
        <View style={s.summaryRow}>
          <Text style={s.summaryLabel}>Subtotal</Text>
          <Text style={s.summaryVal}>${totalPrice.toFixed(2)}</Text>
        </View>

        <View style={s.summaryRow}>
          <Text style={s.summaryLabel}>Tax (0%)</Text>
          <Text style={s.summaryVal}>$0.00</Text>
        </View>

        <View style={[s.summaryRow, s.totalRow]}>
          <Text style={s.totalLabel}>Total</Text>
          <Text style={s.totalVal}>${totalPrice.toFixed(2)}</Text>
        </View>

        <TouchableOpacity style={s.checkoutBtn} onPress={handleCheckout}>
          <Text style={s.checkoutText}>Generate Bill 🧾</Text>
        </TouchableOpacity>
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

    empty: {
      justifyContent: "center",
      alignItems: "center",
    },

    emptyTitle: {
      color: t.text,
      fontSize: 20,
      fontWeight: "700",
      marginBottom: 6,
    },

    emptySub: {
      color: t.textMuted,
      fontSize: 14,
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
      overflow: "hidden",
      shadowColor: t.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 2,
    },

    imgWrap: {
      width: 85,
      backgroundColor: "#fff",
      alignItems: "center",
      justifyContent: "center",
    },

    img: {
      width: 65,
      height: 65,
    },

    info: {
      flex: 1,
      padding: 12,
    },

    name: {
      color: t.text,
      fontSize: 13,
      fontWeight: "600",
      marginBottom: 3,
      lineHeight: 18,
    },

    unitPrice: {
      color: t.textMuted,
      fontSize: 12,
      marginBottom: 8,
    },

    row: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },

    total: {
      color: t.primary,
      fontSize: 16,
      fontWeight: "800",
    },

    qtyRow: {
      flexDirection: "row",
      alignItems: "center",
    },

    qBtn: {
      backgroundColor: t.primary,
      width: 28,
      height: 28,
      borderRadius: 8,
      alignItems: "center",
      justifyContent: "center",
      marginHorizontal: 6,
    },

    qBtnText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "700",
    },

    qty: {
      color: t.text,
      fontSize: 15,
      fontWeight: "700",
      minWidth: 18,
      textAlign: "center",
    },

    footer: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: t.card,
      borderTopWidth: 1,
      borderColor: t.cardBorder,
      padding: 20,
      paddingBottom: 28,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: -4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
    },

    summaryRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 6,
    },

    summaryLabel: {
      color: t.textSecondary,
      fontSize: 14,
    },

    summaryVal: {
      color: t.text,
      fontSize: 14,
    },

    totalRow: {
      borderTopWidth: 1,
      borderColor: t.inputBorder,
      paddingTop: 10,
      marginTop: 4,
      marginBottom: 14,
    },

    totalLabel: {
      color: t.text,
      fontSize: 17,
      fontWeight: "800",
    },

    totalVal: {
      color: t.primary,
      fontSize: 20,
      fontWeight: "800",
    },

    checkoutBtn: {
      backgroundColor: t.accent,
      padding: 16,
      borderRadius: 16,
      alignItems: "center",
      shadowColor: t.accent,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.4,
      shadowRadius: 10,
      elevation: 5,
    },

    checkoutText: {
      color: "#fff",
      fontWeight: "700",
      fontSize: 16,
    },
  });
