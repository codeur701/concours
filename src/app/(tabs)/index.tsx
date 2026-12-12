import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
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
  paleGold: "#FFF5DF",
  paleGreen: "#E7F6F0",
  palePurple: "#F0EBFC",
};

type IconName = keyof typeof Ionicons.glyphMap;

function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={styles.sectionTitle}>
      <Text style={styles.sectionHeading}>{title}</Text>
      {subtitle ? <Text style={styles.sectionSubtitle}>{subtitle}</Text> : null}
    </View>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  background,
  onPress,
  comingSoon = false,
}: {
  icon: IconName;
  title: string;
  description: string;
  background: string;
  onPress?: () => void;
  comingSoon?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? "button" : undefined}
      accessibilityLabel={`${title}. ${description}`}
      style={({ pressed }) => [
        styles.featureCard,
        pressed && onPress ? styles.pressedCard : null,
      ]}
    >
      <View style={[styles.featureIcon, { backgroundColor: background }]}>
        <Ionicons name={icon} size={23} color={COLORS.primary} />
      </View>

      <View style={styles.featureTitleRow}>
        <Text style={styles.featureTitle}>{title}</Text>
        {onPress ? (
          <Ionicons name="arrow-forward" size={16} color={COLORS.primary} />
        ) : null}
      </View>

      <Text style={styles.featureDescription}>{description}</Text>

      {comingSoon ? (
        <View style={styles.comingSoonBadge}>
          <Text style={styles.comingSoonText}>Bientôt disponible</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

export default function HomeScreen() {
  const router = useRouter();

  const openConcours = () => {
    router.push("/concours");
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar style="dark" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* En-tête */}
        <View style={styles.header}>
          <View style={styles.brandContainer}>
            <View style={styles.logo}>
              <Ionicons name="school" size={27} color={COLORS.white} />
            </View>

            <View>
              <Text style={styles.brandName}>Prépa Concours.CI</Text>
              <Text style={styles.brandSubtitle}>
                Ton partenaire de réussite
              </Text>
            </View>
          </View>

          <View style={styles.headerBadge}>
            <View style={styles.onlineDot} />
            <Text style={styles.headerBadgeText}>PRÉPARATION</Text>
          </View>
        </View>

        {/* Message de bienvenue */}
        <View style={styles.welcome}>
          <Text style={styles.welcomeEyebrow}>BIENVENUE SUR TA PLATEFORME</Text>

          <Text style={styles.welcomeTitle}>
            Prépare ton avenir,{"\n"}
            <Text style={styles.welcomeHighlight}>réussis ton concours.</Text>
          </Text>

          <Text style={styles.welcomeDescription}>
            Accède à tes ressources de préparation et avance à ton rythme.
          </Text>
        </View>

        {/* Bannière principale */}
        <View style={styles.heroCard}>
          <View style={styles.heroContent}>
            <View style={styles.heroTag}>
              <Ionicons name="ribbon-outline" size={13} color={COLORS.white} />
              <Text style={styles.heroTagText}>OBJECTIF RÉUSSITE</Text>
            </View>

            <Text style={styles.heroTitle}>Chaque jour compte.</Text>

            <Text style={styles.heroDescription}>
              Apprends, entraîne-toi et prépare sereinement tes concours.
            </Text>

            <Pressable
              onPress={openConcours}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.heroButton,
                pressed && styles.heroButtonPressed,
              ]}
            >
              <Text style={styles.heroButtonText}>Explorer les concours</Text>
              <Ionicons
                name="arrow-forward"
                size={16}
                color={COLORS.primaryDark}
              />
            </Pressable>
          </View>

          <View style={styles.heroIllustration}>
            <Ionicons name="book" size={43} color={COLORS.white} />
            <View style={styles.heroStar}>
              <Ionicons name="star" size={17} color={COLORS.accent} />
            </View>
          </View>

          <View style={styles.heroDecoration} />
        </View>

        {/* Accès rapides */}
        <SectionTitle
          title="Que souhaites-tu faire ?"
          subtitle="Retrouve rapidement tes outils de préparation."
        />

        <View style={styles.featuresGrid}>
          <FeatureCard
            icon="trophy-outline"
            title="Concours"
            description="Découvrir les concours"
            background={COLORS.paleGold}
            onPress={openConcours}
          />

          <FeatureCard
            icon="book-outline"
            title="Cours"
            description="Consulter les leçons"
            background={COLORS.paleBlue}
            comingSoon
          />

          <FeatureCard
            icon="create-outline"
            title="Exercices"
            description="Tester tes connaissances"
            background={COLORS.paleGreen}
            comingSoon
          />

          <FeatureCard
            icon="timer-outline"
            title="Examens blancs"
            description="T'entraîner en conditions réelles"
            background={COLORS.palePurple}
            comingSoon
          />
        </View>

        {/* Section concours */}
        <View style={styles.sectionHeaderRow}>
          <View style={styles.sectionHeaderText}>
            <SectionTitle
              title="Concours disponibles"
              subtitle="Retrouve les domaines de concours à explorer."
            />
          </View>

          <Pressable
            onPress={openConcours}
            accessibilityRole="button"
            accessibilityLabel="Voir tous les concours"
            style={styles.seeAllButton}
          >
            <Text style={styles.seeAllText}>Voir tout</Text>
            <Ionicons name="chevron-forward" size={15} color={COLORS.primary} />
          </Pressable>
        </View>

        <Pressable
          onPress={openConcours}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.emptyCard,
            pressed && styles.pressedCard,
          ]}
        >
          <View style={styles.emptyIcon}>
            <Ionicons name="search" size={27} color={COLORS.primary} />
          </View>

          <Text style={styles.emptyTitle}>Trouve ton prochain objectif</Text>

          <Text style={styles.emptyDescription}>
            Explore les domaines disponibles et découvre les informations
            présentées dans notre catalogue.
          </Text>

          <View style={styles.emptyAction}>
            <Text style={styles.emptyActionText}>Découvrir les concours</Text>
            <Ionicons name="arrow-forward" size={16} color={COLORS.primary} />
          </View>
        </Pressable>

        {/* Section progression */}
        <SectionTitle title="Ton espace de progression" />

        <View style={styles.progressCard}>
          <View style={styles.progressIcon}>
            <Ionicons name="trending-up" size={25} color="#168568" />
          </View>

          <View style={styles.progressTextContainer}>
            <Text style={styles.progressTitle}>Suis tes progrès</Text>
            <Text style={styles.progressDescription}>
              Retrouve tes résultats et ton évolution lorsque les
              fonctionnalités de suivi seront disponibles.
            </Text>
          </View>
        </View>

        {/* Pied de page */}
        <View style={styles.footer}>
          <View style={styles.footerBrandRow}>
            <Ionicons name="school" size={18} color={COLORS.primary} />
            <Text style={styles.footerBrand}>Prépa Concours.CI</Text>
          </View>

          <Text style={styles.footerText}>
            Apprendre aujourd'hui, réussir demain.
          </Text>

          <Text style={styles.footerCopyright}>
            Plateforme de préparation aux concours
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 32,
    maxWidth: 800,
    width: "100%",
    alignSelf: "center",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },

  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  logo: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },

  brandName: {
    color: COLORS.primaryDark,
    fontSize: 17,
    fontWeight: "800",
  },

  brandSubtitle: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 3,
  },

  headerBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: COLORS.paleBlue,
  },

  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },

  headerBadgeText: {
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.4,
  },

  welcome: {
    marginBottom: 22,
  },

  welcomeEyebrow: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.1,
    marginBottom: 10,
  },

  welcomeTitle: {
    color: COLORS.text,
    fontSize: 27,
    lineHeight: 35,
    fontWeight: "800",
  },

  welcomeHighlight: {
    color: COLORS.primary,
  },

  welcomeDescription: {
    color: COLORS.secondary,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 9,
  },

  heroCard: {
    backgroundColor: COLORS.primaryDark,
    borderRadius: 22,
    padding: 20,
    minHeight: 205,
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30,
  },

  heroContent: {
    flex: 1,
    zIndex: 2,
  },

  heroTag: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignSelf: "flex-start",
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  heroTagText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.7,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: "800",
    marginBottom: 7,
  },

  heroDescription: {
    color: "#D9E7F8",
    fontSize: 12,
    lineHeight: 18,
    maxWidth: 220,
  },

  heroButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 8,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 15,
  },

  heroButtonPressed: {
    opacity: 0.8,
  },

  heroButtonText: {
    color: COLORS.primaryDark,
    fontSize: 11,
    fontWeight: "800",
  },

  heroIllustration: {
    width: 76,
    height: 76,
    borderRadius: 23,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },

  heroStar: {
    position: "absolute",
    top: -5,
    right: -5,
    width: 29,
    height: 29,
    borderRadius: 15,
    backgroundColor: COLORS.primaryDark,
    alignItems: "center",
    justifyContent: "center",
  },

  heroDecoration: {
    position: "absolute",
    width: 170,
    height: 170,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.045)",
    right: -60,
    bottom: -105,
  },

  sectionTitle: {
    marginBottom: 15,
  },

  sectionHeading: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "800",
  },

  sectionSubtitle: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 5,
    lineHeight: 18,
  },

  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 30,
  },

  featureCard: {
    width: "48%",
    flexGrow: 1,
    flexBasis: "42%",
    minHeight: 155,
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  pressedCard: {
    opacity: 0.78,
  },

  featureIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  featureTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 5,
  },

  featureTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "800",
    flexShrink: 1,
  },

  featureDescription: {
    color: COLORS.secondary,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },

  comingSoonBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#F1F3F7",
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 4,
    marginTop: 9,
  },

  comingSoonText: {
    color: COLORS.secondary,
    fontSize: 9,
    fontWeight: "700",
  },

  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
  },

  sectionHeaderText: {
    flex: 1,
  },

  seeAllButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 3,
  },

  seeAllText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "800",
  },

  emptyCard: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 28,
  },

  emptyIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: COLORS.paleGold,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  emptyTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "800",
    textAlign: "center",
  },

  emptyDescription: {
    color: COLORS.secondary,
    fontSize: 12,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 7,
  },

  emptyAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginTop: 15,
  },

  emptyActionText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "800",
  },

  progressCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    padding: 16,
    backgroundColor: COLORS.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  progressIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: COLORS.paleGreen,
    alignItems: "center",
    justifyContent: "center",
  },

  progressTextContainer: {
    flex: 1,
  },

  progressTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "800",
  },

  progressDescription: {
    color: COLORS.secondary,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },

  footer: {
    alignItems: "center",
    marginTop: 30,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  footerBrandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  footerBrand: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: "800",
  },

  footerText: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 5,
  },

  footerCopyright: {
    color: COLORS.secondary,
    fontSize: 10,
    marginTop: 8,
  },
});
