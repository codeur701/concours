import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const COLORS = {
  primary: "#174A8B",
  primaryDark: "#123B73",
  accent: "#F2B544",
  background: "#F5F7FB",
  white: "#FFFFFF",
  text: "#172B4D",
  secondary: "#68778D",
  border: "#E5EAF2",
  softBlue: "#E8EEF8",
  softGold: "#FFF5DF",
  softGreen: "#E8F5F0",
  green: "#168568",
};

type Category = {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
  background: string;
};

const CATEGORIES: Category[] = [
  {
    id: "concours",
    title: "Concours",
    subtitle: "Prépare les épreuves",
    icon: "school-outline",
    color: COLORS.primary,
    background: COLORS.softBlue,
  },
  {
    id: "cours",
    title: "Cours",
    subtitle: "Révise les notions",
    icon: "book-outline",
    color: "#168568",
    background: COLORS.softGreen,
  },
  {
    id: "exercices",
    title: "Exercices",
    subtitle: "Entraîne-toi",
    icon: "create-outline",
    color: "#B77A13",
    background: COLORS.softGold,
  },
  {
    id: "examens",
    title: "Examens blancs",
    subtitle: "Teste ton niveau",
    icon: "clipboard-outline",
    color: "#7555A6",
    background: "#F1ECFA",
  },
];

const RESOURCES = [
  {
    id: "1",
    title: "Culture générale",
    category: "Cours",
    description: "Les notions essentielles à maîtriser.",
    icon: "library-outline" as const,
    color: COLORS.primary,
    background: COLORS.softBlue,
  },
  {
    id: "2",
    title: "Logique et raisonnement",
    category: "Exercices",
    description: "Développe tes capacités de réflexion.",
    icon: "bulb-outline" as const,
    color: "#B77A13",
    background: COLORS.softGold,
  },
  {
    id: "3",
    title: "Français",
    category: "Cours",
    description: "Grammaire, vocabulaire et compréhension.",
    icon: "language-outline" as const,
    color: COLORS.green,
    background: COLORS.softGreen,
  },
  {
    id: "4",
    title: "Mathématiques",
    category: "Exercices",
    description: "Révise les bases et entraîne-toi.",
    icon: "calculator-outline" as const,
    color: "#7555A6",
    background: "#F1ECFA",
  },
];

export default function ExploreScreen() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("Tout");

  const filters = ["Tout", "Cours", "Exercices"];

  const filteredResources = useMemo(() => {
    return RESOURCES.filter((resource) => {
      const matchesSearch =
        resource.title.toLowerCase().includes(search.toLowerCase()) ||
        resource.description.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "Tout" || resource.category === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  const openCategory = (category: string) => {
    Alert.alert(
      category,
      "Cette rubrique sera disponible avec le catalogue des contenus de préparation.",
    );
  };

  const openResource = (title: string) => {
    Alert.alert(
      title,
      "Cette ressource sera accessible lorsque les contenus pédagogiques seront intégrés.",
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* EN-TÊTE */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.eyebrow}>TON ESPACE DE PRÉPARATION</Text>
            <Text style={styles.pageTitle}>Découvrir</Text>
            <Text style={styles.headerSubtitle}>
              Explore les ressources pour réussir ton concours.
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="compass-outline" size={27} color={COLORS.primary} />
          </View>
        </View>

        {/* RECHERCHE */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={21} color={COLORS.secondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher un cours, une matière..."
            placeholderTextColor="#94A0B2"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch("")} hitSlop={10}>
              <Ionicons
                name="close-circle"
                size={20}
                color={COLORS.secondary}
              />
            </Pressable>
          )}
        </View>

        {/* CATÉGORIES */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Explorer par catégorie</Text>
              <Text style={styles.sectionSubtitle}>
                Tout ce dont tu as besoin pour progresser.
              </Text>
            </View>
          </View>

          <View style={styles.categoryGrid}>
            {CATEGORIES.map((item) => (
              <Pressable
                key={item.id}
                style={({ pressed }) => [
                  styles.categoryCard,
                  pressed && styles.pressed,
                ]}
                onPress={() => openCategory(item.title)}
              >
                <View
                  style={[
                    styles.categoryIcon,
                    { backgroundColor: item.background },
                  ]}
                >
                  <Ionicons name={item.icon} size={25} color={item.color} />
                </View>

                <Text style={styles.categoryTitle}>{item.title}</Text>
                <Text style={styles.categorySubtitle}>{item.subtitle}</Text>

                <View style={styles.categoryArrow}>
                  <Ionicons
                    name="arrow-forward"
                    size={16}
                    color={COLORS.secondary}
                  />
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        {/* BANNIÈRE */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <View style={styles.bannerLabel}>
              <Ionicons name="rocket-outline" size={14} color="#FFE4A6" />
              <Text style={styles.bannerLabelText}>TON OBJECTIF</Text>
            </View>

            <Text style={styles.bannerTitle}>
              Chaque révision te rapproche de la réussite.
            </Text>

            <Text style={styles.bannerDescription}>
              Organise tes révisions, entraîne-toi et avance à ton rythme.
            </Text>
          </View>

          <View style={styles.bannerDecoration}>
            <Ionicons name="trophy-outline" size={43} color="#FFE4A6" />
          </View>
        </View>

        {/* RESSOURCES */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Ressources à découvrir</Text>
              <Text style={styles.sectionSubtitle}>
                Des contenus pour renforcer tes connaissances.
              </Text>
            </View>

            <Ionicons name="layers-outline" size={22} color={COLORS.primary} />
          </View>

          {/* FILTRES */}
          <View style={styles.filters}>
            {filters.map((filter) => {
              const selected = activeFilter === filter;

              return (
                <Pressable
                  key={filter}
                  onPress={() => setActiveFilter(filter)}
                  style={[
                    styles.filterButton,
                    selected && styles.filterButtonActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      selected && styles.filterTextActive,
                    ]}
                  >
                    {filter}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* LISTE DES RESSOURCES */}
          {filteredResources.length > 0 ? (
            filteredResources.map((resource) => (
              <Pressable
                key={resource.id}
                onPress={() => openResource(resource.title)}
                style={({ pressed }) => [
                  styles.resourceCard,
                  pressed && styles.pressed,
                ]}
              >
                <View
                  style={[
                    styles.resourceIcon,
                    { backgroundColor: resource.background },
                  ]}
                >
                  <Ionicons
                    name={resource.icon}
                    size={24}
                    color={resource.color}
                  />
                </View>

                <View style={styles.resourceInfo}>
                  <Text style={styles.resourceCategory}>
                    {resource.category.toUpperCase()}
                  </Text>
                  <Text style={styles.resourceTitle}>{resource.title}</Text>
                  <Text style={styles.resourceDescription}>
                    {resource.description}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={COLORS.secondary}
                />
              </Pressable>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons
                name="search-outline"
                size={30}
                color={COLORS.secondary}
              />
              <Text style={styles.emptyTitle}>Aucun résultat</Text>
              <Text style={styles.emptyDescription}>
                Essaie un autre mot-clé ou change de filtre.
              </Text>
            </View>
          )}
        </View>

        {/* PIED DE PAGE */}
        <View style={styles.footer}>
          <Ionicons name="school-outline" size={18} color={COLORS.primary} />
          <Text style={styles.footerText}>Prépa Concours.CI</Text>
          <Text style={styles.footerVersion}>
            Apprendre. S'entraîner. Réussir.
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
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 23,
  },
  headerText: {
    flex: 1,
    paddingRight: 12,
  },
  eyebrow: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 7,
  },
  pageTitle: {
    color: COLORS.text,
    fontSize: 29,
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  headerSubtitle: {
    color: COLORS.secondary,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },
  headerIcon: {
    width: 49,
    height: 49,
    borderRadius: 16,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },
  searchContainer: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 15,
    marginBottom: 29,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 13,
    paddingVertical: 0,
  },
  section: {
    marginBottom: 27,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  sectionSubtitle: {
    color: COLORS.secondary,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 4,
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  categoryCard: {
    width: "48.2%",
    minHeight: 153,
    backgroundColor: COLORS.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    position: "relative",
  },
  categoryIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  categoryTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "800",
  },
  categorySubtitle: {
    color: COLORS.secondary,
    fontSize: 11,
    marginTop: 5,
  },
  categoryArrow: {
    position: "absolute",
    right: 13,
    top: 14,
  },
  banner: {
    minHeight: 176,
    backgroundColor: COLORS.primary,
    borderRadius: 20,
    padding: 19,
    marginBottom: 30,
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
  },
  bannerContent: {
    flex: 1,
    zIndex: 1,
  },
  bannerLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },
  bannerLabelText: {
    color: "#FFE4A6",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 19,
    lineHeight: 25,
    fontWeight: "800",
    maxWidth: 260,
  },
  bannerDescription: {
    color: "#DCE8F7",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 9,
    maxWidth: 260,
  },
  bannerDecoration: {
    position: "absolute",
    right: 17,
    top: 17,
    width: 66,
    height: 66,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  filters: {
    flexDirection: "row",
    gap: 9,
    marginBottom: 15,
  },
  filterButton: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    color: COLORS.secondary,
    fontSize: 12,
    fontWeight: "600",
  },
  filterTextActive: {
    color: COLORS.white,
    fontWeight: "700",
  },
  resourceCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 13,
    marginBottom: 11,
    gap: 12,
  },
  resourceIcon: {
    width: 47,
    height: 47,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  resourceInfo: {
    flex: 1,
  },
  resourceCategory: {
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  resourceTitle: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "800",
  },
  resourceDescription: {
    color: COLORS.secondary,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 25,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "800",
    marginTop: 10,
  },
  emptyDescription: {
    color: COLORS.secondary,
    fontSize: 12,
    textAlign: "center",
    marginTop: 5,
  },
  footer: {
    alignItems: "center",
    paddingTop: 9,
    paddingBottom: 10,
  },
  footerText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 6,
  },
  footerVersion: {
    color: COLORS.secondary,
    fontSize: 10,
    marginTop: 4,
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.99 }],
  },
});
