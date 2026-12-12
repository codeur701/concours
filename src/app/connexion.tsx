import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const COLORS = {
  primary: "#174A8B",
  primaryDark: "#123B73",
  background: "#F5F7FB",
  white: "#FFFFFF",
  text: "#172B4D",
  secondary: "#68778D",
  accent: "#F2B544",
  border: "#E5EAF2",
  paleBlue: "#EAF1FC",
};

export default function ConnexionScreen() {
  const router = useRouter();

  const [identifiant, setIdentifiant] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleConnexion = () => {
    if (!identifiant.trim() || !motDePasse) {
      Alert.alert(
        "Champs obligatoires",
        "Veuillez renseigner votre adresse e-mail ou votre numéro de téléphone ainsi que votre mot de passe.",
      );
      return;
    }

    Alert.alert(
      "Connexion en préparation",
      "Le service de connexion sera activé après la mise en place de l'API sécurisée de Prépa Concours.CI. Vos identifiants n'ont pas été envoyés.",
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            <View style={styles.brand}>
              <View style={styles.logo}>
                <Ionicons name="school" size={35} color={COLORS.white} />
              </View>

              <Text style={styles.brandName}>Prépa Concours.CI</Text>

              <Text style={styles.brandSubtitle}>
                Ton partenaire de réussite
              </Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.title}>Heureux de te retrouver !</Text>

              <Text style={styles.description}>
                Connecte-toi pour retrouver ton espace de préparation.
              </Text>

              <Text style={styles.label}>Adresse e-mail ou téléphone</Text>

              <View style={styles.inputContainer}>
                <Ionicons
                  name="person-outline"
                  size={20}
                  color={COLORS.secondary}
                />

                <TextInput
                  style={styles.input}
                  placeholder="E-mail ou numéro de téléphone"
                  placeholderTextColor="#9AA6B6"
                  value={identifiant}
                  onChangeText={setIdentifiant}
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="email-address"
                  returnKeyType="next"
                  accessibilityLabel="Adresse e-mail ou numéro de téléphone"
                />
              </View>

              <View style={styles.passwordLabelRow}>
                <Text style={styles.label}>Mot de passe</Text>
              </View>

              <View style={styles.inputContainer}>
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color={COLORS.secondary}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Saisis ton mot de passe"
                  placeholderTextColor="#9AA6B6"
                  value={motDePasse}
                  onChangeText={setMotDePasse}
                  secureTextEntry={!passwordVisible}
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="done"
                  onSubmitEditing={handleConnexion}
                  accessibilityLabel="Mot de passe"
                />

                <Pressable
                  onPress={() => setPasswordVisible(!passwordVisible)}
                  accessibilityRole="button"
                  accessibilityLabel={
                    passwordVisible
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                  hitSlop={10}
                >
                  <Ionicons
                    name={passwordVisible ? "eye-off-outline" : "eye-outline"}
                    size={21}
                    color={COLORS.secondary}
                  />
                </Pressable>
              </View>

              <Pressable
                onPress={() =>
                  Alert.alert(
                    "Récupération du mot de passe",
                    "Cette fonctionnalité sera ajoutée à la prochaine étape.",
                  )
                }
                style={styles.forgotButton}
              >
                <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
              </Pressable>

              <Pressable
                onPress={handleConnexion}
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.loginButton,
                  pressed && styles.loginButtonPressed,
                ]}
              >
                <Text style={styles.loginButtonText}>Se connecter</Text>

                <Ionicons name="arrow-forward" size={19} color={COLORS.white} />
              </Pressable>

              <View style={styles.registerContainer}>
                <Text style={styles.registerText}>
                  Tu n'as pas encore de compte ?
                </Text>

                <Pressable
                  onPress={() => router.push("/inscription")}
                  accessibilityRole="button"
                >
                  <Text style={styles.registerLink}>Créer un compte</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.security}>
              <Ionicons
                name="shield-checkmark-outline"
                size={19}
                color={COLORS.primary}
              />

              <Text style={styles.securityText}>
                Tes informations sont protégées.
              </Text>
            </View>

            <Text style={styles.footer}>
              Prépa Concours.CI · Apprendre aujourd'hui, réussir demain.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 35,
  },

  container: {
    width: "100%",
    maxWidth: 460,
    alignSelf: "center",
  },

  brand: {
    alignItems: "center",
    marginBottom: 28,
  },

  logo: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
  },

  brandName: {
    color: COLORS.primaryDark,
    fontSize: 23,
    fontWeight: "800",
  },

  brandSubtitle: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 5,
  },

  card: {
    backgroundColor: COLORS.white,
    borderRadius: 23,
    padding: 23,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  title: {
    color: COLORS.text,
    fontSize: 23,
    fontWeight: "800",
  },

  description: {
    color: COLORS.secondary,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 25,
  },

  label: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 9,
  },

  inputContainer: {
    minHeight: 54,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginBottom: 20,
    backgroundColor: "#FCFDFF",
  },

  input: {
    flex: 1,
    color: COLORS.text,
    fontSize: 13,
    paddingVertical: 13,
    outlineStyle: "none",
  } as any,

  passwordLabelRow: {
    marginTop: 1,
  },

  forgotButton: {
    alignSelf: "flex-end",
    marginTop: -8,
    marginBottom: 23,
  },

  forgotText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "700",
  },

  loginButton: {
    minHeight: 54,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },

  loginButtonPressed: {
    backgroundColor: COLORS.primaryDark,
    opacity: 0.9,
  },

  loginButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "800",
  },

  registerContainer: {
    alignItems: "center",
    marginTop: 24,
  },

  registerText: {
    color: COLORS.secondary,
    fontSize: 12,
  },

  registerLink: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 7,
  },

  security: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 23,
  },

  securityText: {
    color: COLORS.secondary,
    fontSize: 11,
  },

  footer: {
    color: COLORS.secondary,
    fontSize: 10,
    textAlign: "center",
    marginTop: 23,
    lineHeight: 17,
  },
});
