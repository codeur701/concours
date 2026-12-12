import { Colors } from "@/constants/theme";
import { NativeTabs } from "expo-router/native-tabs";

export default function AppTabs() {
  const colors = Colors.light;

  return (
    <NativeTabs
      backgroundColor={colors.backgroundElement}
      indicatorColor={colors.backgroundSelected}
      labelStyle={{
        selected: { color: colors.primary },
      }}
    >
      {/* Onglet Accueil */}
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Accueil</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require("@/assets/images/tabIcons/home.png")}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      {/* Onglet Concours */}
      <NativeTabs.Trigger name="concours">
        <NativeTabs.Trigger.Label>Concours</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require("@/assets/images/tabIcons/explore.png")}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      {/* Onglet Découvrir */}
      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Découvrir</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require("@/assets/images/tabIcons/explore.png")}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
