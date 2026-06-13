import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Switch,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";

export default function ProfileScreen({ navigation }: any) {
  const { theme: t, isDark, toggleTheme } = useTheme();
  const { isGrid, toggleLayout } = useCart();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("Admin User");
  const [email, setEmail] = useState("admin@smartpos.com");
  const [phone, setPhone] = useState("+92 300 0000000");
  const s = styles(t);

  const handleSave = () => {
    if (!name || !email || !phone)
      return Alert.alert("Error", "All fields are required.");
    setEditing(false);
    Alert.alert("✅ Saved", "Profile updated successfully.");
  };

  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .substring(0, 2);

  const SettingRow = ({ icon, label, value, onToggle, toggled }: any) => (
    <View style={s.settingRow}>
      <Text style={s.settingIcon}>{icon}</Text>

      <View style={s.settingInfo}>
        <Text style={s.settingLabel}>{label}</Text>
        <Text style={s.settingVal}>{value}</Text>
      </View>

      <Switch
        value={toggled}
        onValueChange={onToggle}
        trackColor={{ false: t.inputBorder, true: t.primary + "88" }}
        thumbColor={toggled ? t.primary : t.textMuted}
      />
    </View>
  );

  return (
    <ScrollView style={s.container} showsVerticalScrollIndicator={false}>
      <View style={s.header}>
        <Text style={s.headerTitle}>Profile</Text>
      </View>

      <View style={s.avatarSection}>
        <View style={s.avatar}>
          <Text style={s.avatarText}>{initials}</Text>
        </View>

        <Text style={s.avatarName}>{name}</Text>
        <Text style={s.avatarEmail}>{email}</Text>
      </View>

      <View style={s.card}>
        <View style={s.cardHeader}>
          <Text style={s.cardTitle}>Personal Details</Text>

          <TouchableOpacity
            onPress={() => (editing ? handleSave() : setEditing(true))}
            style={s.editBtn}
          >
            <Text style={s.editBtnText}>{editing ? "Save" : "Edit"}</Text>
          </TouchableOpacity>
        </View>

        <View style={s.field}>
          <Text style={s.fieldLabel}>Full Name</Text>
          {editing ? (
            <TextInput
              style={s.input}
              value={name}
              onChangeText={setName}
              placeholderTextColor={t.textMuted}
            />
          ) : (
            <Text style={s.fieldVal}>{name}</Text>
          )}
        </View>

        <View style={s.field}>
          <Text style={s.fieldLabel}>Email Address</Text>

          {editing ? (
            <TextInput
              style={s.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={t.textMuted}
            />
          ) : (
            <Text style={s.fieldVal}>{email}</Text>
          )}
        </View>

        <View style={s.field}>
          <Text style={s.fieldLabel}>Phone Number</Text>

          {editing ? (
            <TextInput
              style={s.input}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholderTextColor={t.textMuted}
            />
          ) : (
            <Text style={s.fieldVal}>{phone}</Text>
          )}
        </View>

        {editing && (
          <TouchableOpacity
            style={s.cancelBtn}
            onPress={() => setEditing(false)}
          >
            <Text style={s.cancelText}>Cancel</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={s.card}>
        <Text style={s.cardTitle}>App Settings</Text>

        <SettingRow
          icon="🌙"
          label="Dark Mode"
          value={isDark ? "Enabled" : "Disabled"}
          toggled={isDark}
          onToggle={toggleTheme}
        />

        <View style={s.separator} />

        <SettingRow
          icon="⊞"
          label="Grid Layout"
          value={isGrid ? "Grid view" : "List view"}
          toggled={isGrid}
          onToggle={toggleLayout}
        />
      </View>

      <TouchableOpacity
        style={s.logoutBtn}
        onPress={() => {
          Alert.alert("Logout", "Are you sure?", [
            { text: "Cancel", style: "cancel" },
            {
              text: "Logout",
              style: "destructive",
              onPress: () => navigation.replace("Login"),
            },
          ]);
        }}
      >
        <Text style={s.logoutText}>🚪 Logout</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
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
      paddingBottom: 10,
      backgroundColor: t.headerBg,
    },

    headerTitle: {
      color: t.text,
      fontSize: 22,
      fontWeight: "800",
    },

    avatarSection: {
      alignItems: "center",
      paddingVertical: 24,
    },

    avatar: {
      width: 80,
      height: 80,
      borderRadius: 28,
      backgroundColor: t.primary,
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 12,
      shadowColor: t.primary,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.4,
      shadowRadius: 14,
      elevation: 8,
    },

    avatarText: {
      color: "#fff",
      fontSize: 28,
      fontWeight: "800",
    },

    avatarName: {
      color: t.text,
      fontSize: 18,
      fontWeight: "700",
      marginBottom: 4,
    },

    avatarEmail: {
      color: t.textMuted,
      fontSize: 13,
    },

    card: {
      backgroundColor: t.card,
      borderRadius: 20,
      marginHorizontal: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: t.cardBorder,
      padding: 18,
      shadowColor: t.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 10,
      elevation: 2,
    },

    cardHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
    },

    cardTitle: {
      color: t.text,
      fontSize: 15,
      fontWeight: "700",
    },

    editBtn: {
      backgroundColor: t.primary + "18",
      paddingHorizontal: 14,
      paddingVertical: 6,
      borderRadius: 20,
    },

    editBtnText: {
      color: t.primary,
      fontWeight: "700",
      fontSize: 13,
    },

    field: {
      marginBottom: 14,
    },

    fieldLabel: {
      color: t.textMuted,
      fontSize: 12,
      fontWeight: "600",
      marginBottom: 4,
    },

    fieldVal: {
      color: t.text,
      fontSize: 15,
      fontWeight: "500",
    },

    input: {
      backgroundColor: t.input,
      color: t.text,
      borderRadius: 12,
      padding: 12,
      fontSize: 15,
      borderWidth: 1,
      borderColor: t.inputBorder,
    },

    cancelBtn: {
      alignItems: "center",
      marginTop: 4,
    },

    cancelText: {
      color: t.danger,
      fontWeight: "600",
      fontSize: 14,
    },

    settingRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 6,
    },

    settingIcon: {
      fontSize: 22,
      marginRight: 12,
    },

    settingInfo: {
      flex: 1,
    },

    settingLabel: {
      color: t.text,
      fontSize: 14,
      fontWeight: "600",
    },

    settingVal: {
      color: t.textMuted,
      fontSize: 12,
      marginTop: 1,
    },

    separator: {
      height: 1,
      backgroundColor: t.inputBorder,
      marginVertical: 8,
    },

    logoutBtn: {
      marginHorizontal: 16,
      padding: 16,
      borderRadius: 16,
      alignItems: "center",
      backgroundColor: t.danger + "15",
      borderWidth: 1,
      borderColor: t.danger + "30",
    },

    logoutText: {
      color: t.danger,
      fontWeight: "700",
      fontSize: 15,
    },
  });
