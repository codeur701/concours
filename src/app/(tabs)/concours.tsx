import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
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
  background: "#F5F7FB",
  white: "#FFFFFF",
  primary: "#174A8B",
  text: "#172B4D",
  secondary: "#68778D",
  border: "#E5EAF2",
  selected: "#E8EEF8",
};

const categories = ["Tous", "Administratif", "Écoles", "Santé", "Défense"];

const concours = [
  {
    id: "administratif",
    title: "Concours administratifs",
    category: "Administratif",
    description:
      "Retrouve les concours liés aux métiers de l'administration publique.",
    icon: "briefcase-outline" as const,
  },
  {
    id: "ecoles",
    title: "Écoles de formation",
    category: "Écoles",
    description:
      "Découvre les concours d'entrée dans les écoles et instituts de formation.",
    icon: "school-outline" as const,
  },
  {
    id: "sante",
    title: "Métiers de la santé",
    category: "Santé",
    description:
      "Prépare les concours des établissements et formations du secteur de la santé.",
    icon: "medkit-outline" as const,
  },
  {
    id: "defense",
    title: "Défense et sécurité",
    category: "Défense",
    description:
      "Explore les concours des métiers de la défense et de la sécurité.",
    icon: "shield-checkmark-outline" as const,
  },
];

export default function ConcoursScreen() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredConcours = useMemo(() => {
    const query = search.trim().toLowerCase();

    return concours.filter((item) => {
      const matchesCategory =
        selectedCategory === "Tous" || item.category === selectedCategory;

      const matchesSearch =
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const toggleDetails = (id: string) => {
    setExpandedId((currentId) => (currentId === id ? null : id));
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* En-tête */}
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text style={styles.eyebrow}>PRÉPA CONCOURS.CI</Text>

            <Text style={styles.title}>Les concours</Text>

            <Text style={styles.subtitle}>
              Trouve les concours et prépare ton admission.
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Ionicons name="school-outline" size={25} color={COLORS.primary} />
          </View>
        </View>

        {/* Recherche */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={21} color={COLORS.secondary} />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Rechercher un concours..."
            placeholderTextColor={COLORS.secondary}
            style={styles.searchInput}
            returnKeyType="search"
          />

          {search.length > 0 && (
            <Pressable
              onPress={() => setSearch("")}
              accessibilityRole="button"
              accessibilityLabel="Effacer la recherche"
            >
              <Ionicons
                name="close-circle"
                size={20}
                color={COLORS.secondary}
              />
            </Pressable>
          )}
        </View>

        {/* Information */}
        <View style={styles.infoBanner}>
          <View style={styles.bannerIcon}>
            <Ionicons
              name="information-circle-outline"
              size={23}
              color={COLORS.primary}
            />
          </View>

          <View style={styles.bannerTextContainer}>
            <Text style={styles.bannerTitle}>Catalogue en préparation</Text>

            <Text style={styles.bannerText}>
              Les dates, conditions et avis seront publiés après vérification
              des sources officielles.
            </Text>
          </View>
        </View>

        {/* Catégories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Explorer par domaine</Text>

          <Text style={styles.resultCount}>
            {filteredConcours.length} rubrique(s)
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {categories.map((category) => {
            const selected = selectedCategory === category;

            return (
              <Pressable
                key={category}
                onPress={() => {
                  setSelectedCategory(category);
                  setExpandedId(null);
                }}
                style={[
                  styles.filterChip,
                  selected && styles.filterChipSelected,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    selected && styles.filterTextSelected,
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Liste des rubriques */}
        <View style={styles.cardsContainer}>
          {filteredConcours.map((item) => {
            const expanded = expandedId === item.id;

            return (
              <View key={item.id} style={styles.card}>
                <Pressable
                  onPress={() => toggleDetails(item.id)}
                  style={({ pressed }) => [
                    styles.cardPressable,
                    pressed && styles.cardPressed,
                  ]}
                  accessibilityRole="button"
                  accessibilityState={{ expanded }}
                >
                  <View style={styles.cardIcon}>
                    <Ionicons
                      name={item.icon}
                      size={25}
                      color={COLORS.primary}
                    />
                  </View>

                  <View style={styles.cardContent}>
                    <Text style={styles.cardCategory}>{item.category}</Text>

                    <Text style={styles.cardTitle}>{item.title}</Text>

                    <Text style={styles.cardDescription}>
                      {item.description}
                    </Text>

                    <Text style={styles.cardStatus}>Informations à venir</Text>
                  </View>

                  <Ionicons
                    name={expanded ? "chevron-up" : "chevron-down"}
                    size={20}
                    color={COLORS.secondary}
                  />
                </Pressable>

                {expanded && (
                  <View style={styles.expandedInfo}>
                    <Text style={styles.expandedTitle}>
                      Informations sur cette rubrique
                    </Text>

                    <Text style={styles.expandedText}>
                      Cette rubrique est actuellement une catégorie de
                      démonstration. Les concours précis, les conditions
                      d'accès, les dates, les pièces à fournir et les modalités
                      d'inscription seront ajoutés après vérification des
                      publications officielles.
                    </Text>

                    <View style={styles.pendingLabel}>
                      <Ionicons
                        name="time-outline"
                        size={15}
                        color={COLORS.primary}
                      />

                      <Text style={styles.pendingText}>
                        Contenu officiel en préparation
                      </Text>
                    </View>
                  </View>
                )}
              </View>
            );
          })}

          {/* Aucun résultat */}
          {filteredConcours.length === 0 && (
            <View style={styles.emptyState}>
              <Ionicons
                name="search-outline"
                size={35}
                color={COLORS.secondary}
              />

              <Text style={styles.emptyTitle}>Aucun résultat</Text>

              <Text style={styles.emptyText}>
                Essaie un autre mot-clé ou change de catégorie.
              </Text>

              <Pressable
                onPress={() => {
                  setSearch("");
                  setSelectedCategory("Tous");
                  setExpandedId(null);
                }}
                style={styles.resetButton}
              >
                <Text style={styles.resetButtonText}>
                  Réinitialiser les filtres
                </Text>
              </Pressable>
            </View>
          )}
        </View>

        {/* Note de bas de page */}
        <View style={styles.footerNote}>
          <Ionicons
            name="shield-checkmark-outline"
            size={18}
            color={COLORS.secondary}
          />

          <Text style={styles.footerText}>
            Les informations officielles seront distinguées des contenus
            pédagogiques de préparation.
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
    padding: 20,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  headerText: {
    flex: 1,
  },
  eyebrow: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
    marginBottom: 7,
  },
  title: {
    color: COLORS.text,
    fontSize: 29,
    fontWeight: "800",
  },
  subtitle: {
    color: COLORS.secondary,
    fontSize: 14,
    marginTop: 6,
  },
  headerIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: COLORS.selected,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  searchContainer: {
    height: 53,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 18,
  },
  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
  },
  infoBanner: {
    backgroundColor: COLORS.selected,
    borderRadius: 16,
    padding: 15,
    flexDirection: "row",
    gap: 11,
    marginBottom: 27,
  },
  bannerIcon: {
    paddingTop: 1,
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerTitle: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 5,
  },
  bannerText: {
    color: COLORS.text,
    fontSize: 12,
    lineHeight: 19,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "800",
  },
  resultCount: {
    color: COLORS.secondary,
    fontSize: 12,
  },
  filters: {
    gap: 9,
    paddingBottom: 18,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    color: COLORS.secondary,
    fontSize: 12,
    fontWeight: "700",
  },
  filterTextSelected: {
    color: COLORS.white,
  },
  cardsContainer: {
    gap: 12,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },
  cardPressable: {
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  cardPressed: {
    opacity: 0.75,
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.selected,
    alignItems: "center",
    justifyContent: "center",
  },
  cardContent: {
    flex: 1,
  },
  cardCategory: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: "800",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  cardTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 5,
  },
  cardDescription: {
    color: COLORS.secondary,
    fontSize: 12,
    lineHeight: 18,
  },
  cardStatus: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "700",
    marginTop: 8,
  },
  expandedInfo: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    padding: 15,
    backgroundColor: "#FAFBFD",
  },
  expandedTitle: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 7,
  },
  expandedText: {
    color: COLORS.secondary,
    fontSize: 12,
    lineHeight: 19,
  },
  pendingLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 12,
  },
  pendingText: {
    color: COLORS.primary,
    fontSize: 11,
    fontWeight: "700",
  },
  emptyState: {
    alignItems: "center",
    padding: 30,
    backgroundColor: COLORS.white,
    borderRadius: 16,
  },
  emptyTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "800",
    marginTop: 12,
  },
  emptyText: {
    color: COLORS.secondary,
    fontSize: 13,
    textAlign: "center",
    marginTop: 6,
  },
  resetButton: {
    backgroundColor: COLORS.selected,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: 16,
  },
  resetButtonText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: "800",
  },
  footerNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9,
    marginTop: 25,
    paddingHorizontal: 3,
  },
  footerText: {
    flex: 1,
    color: COLORS.secondary,
    fontSize: 11,
    lineHeight: 17,
  },
});
