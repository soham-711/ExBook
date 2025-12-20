import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

// Responsive scaling utilities
const scale = (size: number, width: number) => (width / 375) * size;
const verticalScale = (size: number, height: number) => (height / 812) * size;
const moderateScale = (size: number, factor: number = 0.5, width: number) =>
  size + (scale(size, width) - size) * factor;

const SearchScreen = () => {
  const { width, height } = useWindowDimensions();
  const styles = createStyles(width, height);
  const [searchQuery, setSearchQuery] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  return (
    <LinearGradient colors={["#70F3FA", "#FFFFFF"]} style={{ flex: 1 }}>
      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Ionicons
            name="chevron-back-outline"
            size={scale(20, width)}
            color="#003EF9"
            onPress={() => router.back()}
          />
          <TextInput
            placeholder="Search for your favorite Book"
            placeholderTextColor="#000000E0"
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={() => {
              if (searchQuery.trim()) {
                setHistory([searchQuery.trim(), ...history].slice(0, 6));
                setSearchQuery("");
              }
            }}
          />
          <TouchableOpacity
            style={{
              borderLeftWidth: 1,
              height: "100%",
              borderLeftColor: "#B6B6B67A",
              justifyContent: "center",
              alignItems: "center",
              paddingLeft: 20,
            }}
          >
            <Ionicons name="mic" size={scale(22, width)} color="#000000" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search History */}
      <View>
        <View style={styles.historyHeader}>
          <Text style={styles.recentTitle}>YOUR RECENT SEARCHES</Text>
          <TouchableOpacity onPress={() => setHistory([])}>
            <Text style={styles.clearText}>CLEAR</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.historyList}>
          {history.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.historyItem}
              onPress={() => setSearchQuery(item)}
            >
              <Text style={styles.historyText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </LinearGradient>
  );
};

export default SearchScreen;

const createStyles = (width: number, height: number) => {
  const s = (size: number) => scale(size, width);
  const vs = (size: number) => verticalScale(size, height);
  const ms = (size: number, factor?: number) =>
    moderateScale(size, factor, width);

  return StyleSheet.create({
    container: {
      flex: 1,
    },

    header: {
      paddingTop: vs(60),
      paddingHorizontal: s(16),
    },

    headerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    searchBox: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#ECEBEB",
      borderRadius: ms(9),
      paddingHorizontal: s(12),
      height: vs(42),
      elevation: 6,
    },

    searchInput: {
      flex: 1,
      marginHorizontal: s(5),
      fontSize: ms(15),
      color: "#000000E0",
    },

    mainContent: {
      flex: 1,
      height: 50,
    },

    historyHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: s(16),
      marginTop: vs(15),
    },

    recentTitle: {
      fontSize: ms(14),
      fontWeight: "400",
      color: "#00000075",
    },

    clearText: {
      fontSize: ms(11.5),
      color: "#FF0000",
    },

    historyList: {
      flexDirection: "row",
      flexWrap: "wrap",
      paddingHorizontal: s(16),
      marginTop: vs(10),
    },

    historyItem: {
      backgroundColor: "#D9D9D970",
      borderRadius: ms(5),
      borderWidth: 1,
      borderColor: "#488487",
      paddingHorizontal: s(12),
      paddingVertical: vs(6),
      marginRight: s(8),
      marginBottom: vs(8),
    },

    historyText: {
      fontSize: ms(15),
      color: "#00000075",
      fontWeight: "400",
    },
  });
};
