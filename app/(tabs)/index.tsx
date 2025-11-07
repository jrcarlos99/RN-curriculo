import { Image } from "expo-image";
import { Pressable, StyleSheet } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { SafeAreaView } from "react-native-safe-area-context";

const avatarUrl = "https://github.com/jrcarlos99.png";

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <SafeAreaView style={styles.safeHeader}>
          <ThemedView style={styles.headerContent}>
            <ThemedView style={styles.avatarWrapper}>
              <Image source={{ uri: avatarUrl }} style={styles.avatar} />
            </ThemedView>
            <ThemedText style={styles.headerName}>João Carlos</ThemedText>
            <ThemedText style={styles.headerRole}>
              Web Developer - React & Java
            </ThemedText>
          </ThemedView>
        </SafeAreaView>
      }
    >
      {/* Habilidades */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText style={styles.sectionTitle}>Habilidades</ThemedText>
        <ThemedText>- React</ThemedText>
        <ThemedText>- Typescript</ThemedText>
        <ThemedText>- React Native</ThemedText>
        <ThemedText>- Java</ThemedText>
        <ThemedText>- Spring Boot</ThemedText>
        <ThemedText>- MySQL</ThemedText>
        <ThemedText>- PostgreSQL</ThemedText>
      </ThemedView>

      {/* Experiência */}
      <ThemedView style={styles.stepContainer}>
        <ThemedText style={styles.sectionTitle}>Experiência</ThemedText>
        <ThemedText>- SiDi (2025.1 - 2025.2)</ThemedText>
        <ThemedText>
          - Criação de uma plataforma web para o gerenciamento de pontos.
        </ThemedText>
        <ThemedText>
          - Corpo de Bombeiros Militar de Pernambuco (2025.2 - 2026.1)
        </ThemedText>
        <ThemedText>
          - Criação de uma plataforma web PWA para o gerenciamento de
          ocorrências.
        </ThemedText>
      </ThemedView>

      {/* Contato */}
      <ThemedView style={styles.stepContainer}>
        <Pressable style={styles.button}>
          <ThemedText style={styles.buttonText}>Fale comigo!</ThemedText>
        </Pressable>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  // Container principal do ParallaxScrollView
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  // Cabeçalho com nome e função
  titleContainer: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    gap: 4,
  },

  // Avatar / Foto de perfil
  avatar: {
    width: 240,
    height: 240,
    borderRadius: 70,
  },

  avatarWrapper: {
    height: "90%",
    borderRadius: 70,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 40,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },

  headerContent: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 40,
    paddingBottom: 50,
    height: "100%",
    gap: 8,
  },

  headerName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 5,
    textAlign: "center",
    flexWrap: "nowrap",
    maxWidth: "90%",
  },

  headerRole: {
    fontSize: 14,
    color: "#fff",
    marginTop: 4,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },

  // Nome principal
  name: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "#333",
    flexWrap: "nowrap",
  },

  // Cargo ou função
  role: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 12,
  },

  // Seções (habilidades, experiência, etc.)
  section: {
    marginVertical: 16,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#fff",
    width: "90%",
    alignSelf: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    color: "#333",
  },

  safeHeader: {
    flex: 1,
  },

  // Botão de contato
  button: {
    backgroundColor: "#1D3D47",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 16,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  // Reaproveitando do template
  stepContainer: {
    gap: 8,
    marginBottom: 12,
  },

  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
