import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
  Dimensions,
} from "react-native";
import { useTheme } from "../context/ThemeContext";

const { width } = Dimensions.get("window");

export default function LoginScreen({ navigation }: any) {
  const { theme } = useTheme();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const btnScale = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const pressIn = () =>
    Animated.spring(btnScale, { toValue: 0.96, useNativeDriver: true }).start();
  const pressOut = () =>
    Animated.spring(btnScale, { toValue: 1, useNativeDriver: true }).start();

  const handleLogin = () => {
    if (!username || !password)
      return Alert.alert("Missing Fields", "Please enter both fields.");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (username === "admin" && password === "1234")
        navigation.replace("Main");
      else Alert.alert("Login Failed", "Invalid credentials. Try admin / 1234");
    }, 800);
  };

  const s = styles(theme);

  return (
    <View style={s.container}>
      <View
        style={[
          s.blob,
          { top: -60, left: -60, backgroundColor: theme.primary + "33" },
        ]}
      />
      <View
        style={[
          s.blob,
          {
            bottom: 40,
            right: -80,
            backgroundColor: "#10b981" + "22",
            width: 260,
            height: 260,
          },
        ]}
      />

      <Animated.View style={[s.card, { opacity: fadeAnim }]}>
        <View style={s.logoWrap}>
          <Text style={s.logoIcon}>🛒</Text>
        </View>

        <Text style={s.title}>SmartPOS</Text>
        <Text style={s.sub}>Sign in to your account</Text>

        <View style={s.inputWrap}>
          <Text style={s.label}>Username</Text>

          <TextInput
            style={s.input}
            placeholder="Enter username"
            placeholderTextColor={theme.textMuted}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
        </View>

        <View style={s.inputWrap}>
          <Text style={s.label}>Password</Text>
          <TextInput
            style={s.input}
            placeholder="Enter password"
            placeholderTextColor={theme.textMuted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <Animated.View style={{ transform: [{ scale: btnScale }] }}>
          <TouchableOpacity
            style={[s.btn, loading && { opacity: 0.7 }]}
            onPress={handleLogin}
            onPressIn={pressIn}
            onPressOut={pressOut}
            activeOpacity={1}
          >
            <Text style={s.btnText}>
              {loading ? "Signing in..." : "Sign In"}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        <Text style={s.hint}>Demo credentials: admin / 1234</Text>
      </Animated.View>
    </View>
  );
}

const styles = (t: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: t.bg,
      justifyContent: "center",
      padding: 24,
    },

    blob: {
      position: "absolute",
      width: 220,
      height: 220,
      borderRadius: 110,
    },

    card: {
      backgroundColor: t.card,
      borderRadius: 24,
      padding: 28,
      borderWidth: 1,
      borderColor: t.cardBorder,
      shadowColor: t.shadow,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.12,
      shadowRadius: 24,
      elevation: 8,
    },

    logoWrap: {
      width: 64,
      height: 64,
      borderRadius: 20,
      backgroundColor: t.primary + "20",
      alignItems: "center",
      justifyContent: "center",
      alignSelf: "center",
      marginBottom: 12,
    },

    logoIcon: {
      fontSize: 32,
    },

    title: {
      fontSize: 28,
      fontWeight: "800",
      color: t.text,
      textAlign: "center",
      marginBottom: 4,
    },

    sub: {
      color: t.textSecondary,
      textAlign: "center",
      marginBottom: 28,
      fontSize: 14,
    },

    inputWrap: {
      marginBottom: 16,
    },

    label: {
      color: t.textSecondary,
      fontSize: 13,
      fontWeight: "600",
      marginBottom: 6,
    },

    input: {
      backgroundColor: t.input,
      color: t.text,
      borderRadius: 12,
      padding: 14,
      fontSize: 15,
      borderWidth: 1,
      borderColor: t.inputBorder,
    },

    btn: {
      backgroundColor: t.primary,
      padding: 16,
      borderRadius: 14,
      alignItems: "center",
      marginTop: 8,
      shadowColor: t.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 6,
    },

    btnText: {
      color: "#fff",
      fontWeight: "700",
      fontSize: 16,
    },

    hint: {
      color: t.textMuted,
      textAlign: "center",
      marginTop: 20,
      fontSize: 12,
    },
  });
