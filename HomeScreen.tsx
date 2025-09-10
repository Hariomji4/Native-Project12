import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.languageBtn}>
          <Icon name="language" size={18} color="#fff" />
          <Text style={styles.languageText}> Language</Text>
        </TouchableOpacity>
        <Icon name="image-outline" size={26} color="#000" />
      </View>

      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Icon name="search-outline" size={20} color="#999" />
        <TextInput
          placeholder="Search"
          placeholderTextColor="#999"
          style={styles.searchInput}
        />
        <Icon name="mic-outline" size={22} color="#999" />
      </View>

      {/* Cards */}
      <ScrollView contentContainerStyle={styles.cardContainer}>
        <TouchableOpacity style={styles.card}>
          <Icon name="leaf-outline" size={40} color="#ccc" />
          <Text style={styles.cardTitle}>Suitable Crop</Text>
          <Text style={styles.cardText}>Body text.</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Icon name="cloud-outline" size={40} color="#ccc" />
          <Text style={styles.cardTitle}>Weather</Text>
          <Text style={styles.cardText}>Body text.</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Icon name="business-outline" size={40} color="#ccc" />
          <Text style={styles.cardTitle}>Market Info</Text>
          <Text style={styles.cardText}>Body text.</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.card}>
          <Icon name="warning-outline" size={40} color="#ccc" />
          <Text style={styles.cardTitle}>Warnings</Text>
          <Text style={styles.cardText}>Body text.</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="home" size={22} color="#6C4DE6" />
          <Text style={[styles.navText, { color: "#6C4DE6" }]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="folder-outline" size={22} color="#333" />
          <Text style={styles.navText}>Reports</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="time-outline" size={22} color="#333" />
          <Text style={styles.navText}>History</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="chatbubble-outline" size={22} color="#333" />
          <Text style={styles.navText}>Chat</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#CFFFD2",
  },
  header: {
    backgroundColor: "#6DE0E6",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  languageBtn: {
    flexDirection: "row",
    backgroundColor: "#6C4DE6",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: "center",
  },
  languageText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
  searchBar: {
    flexDirection: "row",
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 30,
    paddingHorizontal: 12,
    alignItems: "center",
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "#333",
  },
  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 10,
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#fff",
    width: "47%",
    borderRadius: 12,
    padding: 14,
    marginVertical: 8,
    alignItems: "flex-start",
    elevation: 2,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "bold",
    marginTop: 10,
  },
  cardText: {
    fontSize: 13,
    color: "#555",
  },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#F7F4FB",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    justifyContent: "space-around",
    paddingVertical: 12,
  },
  navItem: {
    alignItems: "center",
  },
  navText: {
    fontSize: 12,
    color: "#333",
    marginTop: 2,
  },
});

