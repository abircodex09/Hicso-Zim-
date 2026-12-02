import React, { useState } from "react";
import {
  SafeAreaView, View, Text, Pressable, StatusBar, ScrollView,
  StyleSheet
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";
import ChatInput from "./src/components/ChatInput";

const COLORS = {
  background: "#090A10",
  surface: "#151822",
  surfaceAlt: "#202432",
  text: "#F6F7FB",
  muted: "#A0A5B5",
  border: "#292E3D",
  accent: "#7585FF"
};

const TABS = [
  { key: "Home", glyph: "⌂" },
  { key: "Search", glyph: "⌕" },
  { key: "Reels", glyph: "▷" },
  { key: "Chats", glyph: "✉" },
  { key: "Profile", glyph: "◉" }
];

function ScreenHeader({ title, showActions = true }) {
  return (
    <View style={styles.header}>
      <Text style={styles.brand}>{title}</Text>
      {showActions ? (
        <View style={styles.headerActions}>
          <Pressable accessibilityRole="button" accessibilityLabel="Notifications">
            <Text style={styles.headerIcon}>♡</Text>
          </Pressable>
          <Pressable accessibilityRole="button" accessibilityLabel="More options">
            <Text style={styles.headerIcon}>⋮</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}

function StoriesRow() {
  const people = ["Your story", "Alex", "Mira", "Sam", "Noah"];
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Stories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {people.map((person, index) => (
          <View key={person} style={styles.storyItem}>
            <LinearGradient
              colors={["#F0448B", "#7A6CFF", "#35CFC1"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.storyRing}
            >
              <View style={styles.storyInner}>
                <Text style={styles.storyInitial}>{index === 0 ? "+" : person[0]}</Text>
              </View>
            </LinearGradient>
            <Text numberOfLines={1} style={styles.storyLabel}>{person}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function FeedCard() {
  return (
    <View style={styles.feedCard}>
      <View style={styles.postHeader}>
        <View style={styles.avatar}><Text style={styles.avatarText}>H</Text></View>
        <View style={styles.postIdentity}>
          <Text style={styles.postUsername}>hicsozim_official</Text>
          <Text style={styles.mutedSmall}>Suggested post</Text>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Post options">
          <Text style={styles.moreIcon}>⋯</Text>
        </Pressable>
      </View>
      <LinearGradient
        colors={["#172344", "#35264F", "#12343B"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.postArtwork}
      >
        <Text style={styles.artworkTitle}>HICSO ZIM</Text>
        <Text style={styles.artworkSubtitle}>Your world. Your connection.</Text>
      </LinearGradient>
      <View style={styles.postActions}>
        <Text style={styles.actionGlyph}>♡</Text>
        <Text style={styles.actionGlyph}>◯</Text>
        <Text style={styles.actionGlyph}>➤</Text>
        <Text style={[styles.actionGlyph, styles.saveGlyph]}>♧</Text>
      </View>
      <Text style={styles.postCaption}>Welcome to Hicso Zim</Text>
      <Text style={styles.postDescription}>Your social space starts here.</Text>
    </View>
  );
}

function HomeScreen() {
  return (
    <ScrollView contentContainerStyle={styles.homeContent} showsVerticalScrollIndicator={false}>
      <StoriesRow />
      <View style={styles.separator} />
      <FeedCard />
    </ScrollView>
  );
}

function ChatsScreen() {
  const chats = ["Alex", "Mira", "Sam"];
  return (
    <View style={styles.chatScreen}>
      <Text style={styles.eyebrow}>NOTES</Text>
      <View style={styles.notesCard}>
        <Text style={styles.notesTitle}>Notes from friends</Text>
        <Text style={styles.mutedText}>Your notes and friends’ notes will appear here.</Text>
      </View>
      <Text style={styles.sectionTitle}>Messages</Text>
      {chats.map((name, index) => (
        <Pressable key={name} style={styles.chatRow} accessibilityRole="button">
          <View style={[styles.chatAvatar, { backgroundColor: ["#343B68", "#5A3158", "#28524F"][index] }]}>
            <Text style={styles.avatarText}>{name[0]}</Text>
          </View>
          <View>
            <Text style={styles.postUsername}>{name}</Text>
            <Text style={styles.mutedSmall}>Demo conversation</Text>
          </View>
        </Pressable>
      ))}
      <View style={styles.chatComposer}>
        <ChatInput onSend={() => {}} />
      </View>
    </View>
  );
}

function PlaceholderScreen({ title }) {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderTitle}>{title}</Text>
      <Text style={styles.mutedText}>This section is planned for the next development stage.</Text>
    </View>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("Home");
  return (
    <SafeAreaView style={styles.app}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <ExpoStatusBar style="light" />
      <ScreenHeader title={activeTab === "Home" ? "Hicso Zim" : activeTab === "Chats" ? "Messages" : activeTab} />
      {activeTab === "Home" ? <HomeScreen /> :
        activeTab === "Chats" ? <ChatsScreen /> :
        <PlaceholderScreen title={activeTab} />}
      <View style={styles.tabBar}>
        {TABS.map((tab) => {
          const selected = activeTab === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={styles.tab}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={tab.key}
            >
              <Text style={[styles.tabGlyph, selected && styles.selectedTabGlyph]}>{tab.glyph}</Text>
              <Text style={[styles.tabLabel, selected && styles.selectedTabLabel]}>{tab.key}</Text>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: COLORS.background },
  header: { height: 58, paddingHorizontal: 18, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brand: { color: COLORS.text, fontSize: 23, fontWeight: "800", letterSpacing: -0.5 },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 18 },
  headerIcon: { color: COLORS.text, fontSize: 24 },
  homeContent: { padding: 16, paddingBottom: 28 },
  section: { marginBottom: 4 },
  sectionTitle: { color: COLORS.text, fontSize: 18, fontWeight: "700", marginBottom: 12 },
  storyItem: { width: 70, alignItems: "center", marginRight: 10 },
  storyRing: { width: 62, height: 62, borderRadius: 31, padding: 3 },
  storyInner: { flex: 1, borderRadius: 28, backgroundColor: COLORS.surface, alignItems: "center", justifyContent: "center" },
  storyInitial: { color: COLORS.text, fontWeight: "800", fontSize: 17 },
  storyLabel: { color: COLORS.muted, fontSize: 11, marginTop: 6, maxWidth: 68 },
  separator: { height: 1, backgroundColor: COLORS.border, marginVertical: 18 },
  feedCard: { backgroundColor: COLORS.surface, borderRadius: 18, padding: 14 },
  postHeader: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: "#343B68", alignItems: "center", justifyContent: "center" },
  avatarText: { color: "#FFFFFF", fontWeight: "800" },
  postIdentity: { marginLeft: 10, flex: 1 },
  postUsername: { color: COLORS.text, fontWeight: "700" },
  mutedSmall: { color: COLORS.muted, fontSize: 11, marginTop: 2 },
  moreIcon: { color: COLORS.muted, fontSize: 22 },
  postArtwork: { height: 240, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  artworkTitle: { color: "#FFFFFF", fontSize: 28, fontWeight: "900", letterSpacing: 2 },
  artworkSubtitle: { color: "#D8DCFF", marginTop: 7, fontSize: 12 },
  postActions: { flexDirection: "row", alignItems: "center", gap: 18, marginTop: 13 },
  actionGlyph: { color: COLORS.text, fontSize: 21 },
  saveGlyph: { marginLeft: "auto" },
  postCaption: { color: COLORS.text, fontWeight: "700", marginTop: 10 },
  postDescription: { color: COLORS.muted, marginTop: 4, fontSize: 13 },
  chatScreen: { flex: 1, paddingHorizontal: 16, paddingTop: 5 },
  eyebrow: { color: COLORS.muted, fontSize: 11, letterSpacing: 1.2, marginBottom: 10 },
  notesCard: { backgroundColor: COLORS.surface, borderRadius: 16, padding: 14, marginBottom: 18 },
  notesTitle: { color: COLORS.text, fontWeight: "700", marginBottom: 7 },
  mutedText: { color: COLORS.muted, fontSize: 13, lineHeight: 19 },
  chatRow: { flexDirection: "row", alignItems: "center", paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: COLORS.border, gap: 12 },
  chatAvatar: { width: 42, height: 42, borderRadius: 21, alignItems: "center", justifyContent: "center" },
  chatComposer: { marginTop: "auto", paddingTop: 12, paddingBottom: 8 },
  placeholder: { flex: 1, alignItems: "center", justifyContent: "center", padding: 28 },
  placeholderTitle: { color: COLORS.text, fontSize: 24, fontWeight: "800", marginBottom: 8 },
  tabBar: { height: 64, borderTopWidth: 1, borderTopColor: COLORS.border, flexDirection: "row", alignItems: "center", justifyContent: "space-around", backgroundColor: "#10121A" },
  tab: { minWidth: 55, alignItems: "center", justifyContent: "center" },
  tabGlyph: { fontSize: 20, color: COLORS.muted },
  selectedTabGlyph: { color: COLORS.accent },
  tabLabel: { fontSize: 10, color: COLORS.muted, marginTop: 2 },
  selectedTabLabel: { color: COLORS.accent }
});
