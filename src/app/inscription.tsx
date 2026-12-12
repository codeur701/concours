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
  border: "#E5EAF2",
  paleBlue: "#EAF1FC",
};

export default function InscriptionScreen() {
  const router = useRouter();

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [confirmation, setConfirmation] = useState("");

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmationVisible, setConfirmationVisible] = useState(false);

  const handleInscription = () => {
    if (!nom.trim() || !prenom.trim()) {
      Alert.alert(
        "Informations manquantes",
        "Veuillez renseigner votre nom et votre prénom.",
      );
      return;
    }

    if (!email.trim() && !telephone.trim()) {
      Alert.alert(
        "Identifiant obligatoire",
        "Veuillez renseigner au moins une adresse e-mail ou un numéro de téléphone.",
      );
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert(
        "Adresse invalide",
        "Veuillez vérifier votre adresse e-mail.",
      );
      return;
    }

    if (motDePasse.length < 6) {
      Alert.alert(
        "Mot de passe invalide",
        "Le mot de passe doit contenir au moins 6 caractères.",
      );
      return;
    }

    if (!/[A-Z]/.test(motDePasse) || !/[a-z]/.test(motDePasse)) {
      Alert.alert(
        "Mot de passe invalide",
        "Le mot de passe doit contenir au moins une majuscule et une minuscule.",
      );
      return;
    }

    if (motDePasse !== confirmation) {
      Alert.alert(
        "Confirmation incorrecte",
        "Les deux mots de passe ne correspondent pas.",
      );
      return;
    }

    Alert.alert(
      "Inscription en préparation",
      "Le formulaire est valide. La création du compte sera activée après la mise en place de l'API PHP sécurisée. Aucune donnée n'a été envoyée.",
    );
  };

  const renderInput = (
    label: string,
    placeholder: string,
    value: string,
    onChangeText: (value: string) => void,
    icon: keyof typeof Ionicons.glyphMap,
    options: {
      keyboardType?: "default" | "email-address" | "phone-pad";
      autoCapitalize?: "none" | "sentences" | "words" | "characters";
    } = {},
  ) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputContainer}>
        <Ionicons name={icon} size={19} color={COLORS.secondary} />
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#9AA6B6"
          value={value}
          onChangeText={onChangeText}
          keyboardType={options.keyboardType ?? "default"}
          autoCapitalize={options.autoCapitalize ?? "sentences"}
          autoCorrect={false}
        />
      </View>
    </View>
  );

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
            <View style={styles.header}>
              <Pressable
                onPress={() => router.replace("/connexion")}
                style={styles.backButton}
                accessibilityRole="button"
                accessibilityLabel="Retour à la connexion"
              >
                <Ionicons name="arrow-back" size={21} color={COLORS.primary} />
              </Pressable>

              <View style={styles.logo}>
                <Ionicons name="school" size={32} color={COLORS.white} />
              </View>

              <Text style={styles.brandName}>Prépa Concours.CI</Text>
              <Text style={styles.subtitle}>
                Rejoins notre communauté de candidats
              </Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.title}>Créer un compte</Text>
              <Text style={styles.description}>
                Renseigne tes informations pour commencer ta préparation.
              </Text>

              {renderInput("Nom", "Ton nom", nom, setNom, "person-outline")}
              {renderInput(
                "Prénom",
                "Ton prénom",
                prenom,
                setPrenom,
                "person-outline",
              )}

              {renderInput(
                "Adresse e-mail (facultative)",
                "exemple@email.com",
                email,
                setEmail,
                "mail-outline",
                { keyboardType: "email-address", autoCapitalize: "none" },
              )}

              {renderInput(
                "Numéro de téléphone (facultatif)",
                "Ton numéro de téléphone",
                telephone,
                setTelephone,
                "call-outline",
                { keyboardType: "phone-pad" },
              )}

              <Text style={styles.helper}>
                Renseigne au moins une adresse e-mail ou un numéro de téléphone.
              </Text>

              <View style={styles.field}>
                <Text style={styles.label}>Mot de passe</Text>
                <View style={styles.inputContainer}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={19}
                    color={COLORS.secondary}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Créer un mot de passe"
                    placeholderTextColor="#9AA6B6"
                    value={motDePasse}
                    onChangeText={setMotDePasse}
                    secureTextEntry={!passwordVisible}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <Pressable
                    onPress={() => setPasswordVisible(!passwordVisible)}
                    hitSlop={10}
                    accessibilityRole="button"
                    accessibilityLabel={
                      passwordVisible
                        ? "Masquer le mot de passe"
                        : "Afficher le mot de passe"
                    }
                  >
                    <Ionicons
                      name={passwordVisible ? "eye-off-outline" : "eye-outline"}
                      size={20}
                      color={COLORS.secondary}
                    />
                  </Pressable>
                </View>
              </View>

              <Text style={styles.helper}>
                6 caractères minimum, avec au moins une majuscule et une
                minuscule.
              </Text>

              <View style={styles.field}>
                <Text style={styles.label}>Confirmer le mot de passe</Text>
                <View style={styles.inputContainer}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={19}
                    color={COLORS.secondary}
                  />
                  <TextInput
                    style={styles.input}
                    placeholder="Répéter le mot de passe"
                    placeholderTextColor="#9AA6B6"
                    value={confirmation}
                    onChangeText={setConfirmation}
                    secureTextEntry={!confirmationVisible}
                    autoCapitalize="none"
                    autoCorrect={false}
                    onSubmitEditing={handleInscription}
                  />
                  <Pressable
                    onPress={() => setConfirmationVisible(!confirmationVisible)}
                    hitSlop={10}
                    accessibilityRole="button"
                    accessibilityLabel={
                      confirmationVisible
                        ? "Masquer la confirmation"
                        : "Afficher la confirmation"
                    }
                  >
                    <Ionicons
                      name={
                        confirmationVisible ? "eye-off-outline" : "eye-outline"
                      }
                      size={20}
                      color={COLORS.secondary}
                    />
                  </Pressable>
                </View>
              </View>

              <Pressable
                onPress={handleInscription}
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.submitButton,
                  pressed && styles.submitButtonPressed,
                ]}
              >
                <Text style={styles.submitButtonText}>Créer mon compte</Text>
                <Ionicons name="arrow-forward" size={19} color={COLORS.white} />
              </Pressable>

              <View style={styles.loginContainer}>
                <Text style={styles.loginText}>Tu as déjà un compte ?</Text>
                <Pressable
                  onPress={() => router.replace("/connexion")}
                  accessibilityRole="button"
                >
                  <Text style={styles.loginLink}>Se connecter</Text>
                </Pressable>
              </View>
            </View>

            <View style={styles.security}>
              <Ionicons
                name="shield-checkmark-outline"
                size={18}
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
    paddingVertical: 30,
  },
  container: {
    width: "100%",
    maxWidth: 460,
    alignSelf: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  backButton: {
    alignSelf: "flex-start",
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  logo: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  brandName: {
    color: COLORS.primaryDark,
    fontSize: 22,
    fontWeight: "800",
  },
  subtitle: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 6,
    textAlign: "center",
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
    marginBottom: 23,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    color: COLORS.text,
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 9,
  },
  inputContainer: {
    minHeight: 53,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    paddingHorizontal: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#FCFDFF",
  },
  input: {
    flex: 1,
    color: COLORS.text,
    fontSize: 13,
    paddingVertical: 12,
  },
  helper: {
    color: COLORS.secondary,
    fontSize: 11,
    lineHeight: 17,
    marginTop: -7,
    marginBottom: 17,
  },
  submitButton: {
    minHeight: 54,
    borderRadius: 13,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    marginTop: 8,
  },
  submitButtonPressed: {
    backgroundColor: COLORS.primaryDark,
    opacity: 0.9,
  },
  submitButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "800",
  },
  loginContainer: {
    alignItems: "center",
    marginTop: 23,
  },
  loginText: {
    color: COLORS.secondary,
    fontSize: 12,
  },
  loginLink: {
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
    marginTop: 22,
  },
  securityText: {
    color: COLORS.secondary,
    fontSize: 11,
  },
  footer: {
    color: COLORS.secondary,
    fontSize: 10,
    textAlign: "center",
    marginTop: 21,
    lineHeight: 17,
  },
});
