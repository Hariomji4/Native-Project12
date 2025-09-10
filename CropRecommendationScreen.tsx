// import React from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
// } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";

// const CropRecommendationScreen: React.FC = () => {
//   const cards = [
//     "Nitrogen (N)",
//     "Phosphorus (P)",
//     "Potassium (K)",
//     "PH",
//     "Humidity",
//     "Temperature",
//     "Rainfall",
//   ];

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.headerText}>Crop Recommendation</Text>
//         <Icon name="image-outline" size={26} color="#000" />
//       </View>

//       {/* Cards */}
//       <ScrollView contentContainerStyle={styles.cardContainer}>
//         {cards.map((label, index) => (
//           <View key={index} style={styles.card}>
//             <Text style={styles.cardTitle}>{label}</Text>
//             <Text style={styles.cardText}>Body text.</Text>
//             <TouchableOpacity style={styles.editIcon}>
//               <Icon name="create-outline" size={18} color="#000" />
//             </TouchableOpacity>
//           </View>
//         ))}

//         {/* Crop Result */}
//         <View style={styles.resultCard}>
//           <Text style={styles.cropName}>Crop_Name</Text>
//           <Text style={styles.cropSubtitle}>Best Suitable Crop</Text>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// export default CropRecommendationScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#CFFFD2",
//     paddingHorizontal: 12,
//     paddingTop: 16,
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     backgroundColor: "#6DE0E6",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 12,
//   },
//   headerText: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#000",
//   },
//   cardContainer: {
//     paddingBottom: 20,
//     alignItems: "center",
//   },
//   card: {
//     backgroundColor: "#fff",
//     width: "90%",
//     borderRadius: 12,
//     padding: 12,
//     marginVertical: 6,
//     elevation: 2,
//     position: "relative",
//   },
//   cardTitle: {
//     fontWeight: "bold",
//     fontSize: 15,
//     marginBottom: 4,
//   },
//   cardText: {
//     fontSize: 13,
//     color: "#555",
//   },
//   editIcon: {
//     position: "absolute",
//     right: 10,
//     bottom: 10,
//   },
//   resultCard: {
//     backgroundColor: "#fff",
//     width: "90%",
//     borderRadius: 12,
//     padding: 16,
//     marginTop: 12,
//     alignItems: "center",
//     elevation: 3,
//   },
//   cropName: {
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   cropSubtitle: {
//     fontSize: 13,
//     color: "#555",
//     marginTop: 4,
//   },
// });












// new features


// import React from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   FlatList,
//   Alert,
// } from "react-native";
// import Icon from "react-native-vector-icons/Ionicons";

// const CropRecommendationScreen: React.FC = () => {
//   const cards = [
//     "Nitrogen (N)",
//     "Phosphorus (P)",
//     "Potassium (K)",
//     "PH",
//     "Humidity",
//     "Temperature",
//     "Rainfall",
//   ];

//   const handleEdit = (label: string) => {
//     Alert.alert("Edit Value", `You clicked edit for ${label}`);
//     // Later: open modal or navigate to input screen
//   };

//   return (
//     <View style={styles.container}>
//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.headerText}>Crop Recommendation</Text>
//         <Icon name="image-outline" size={26} color="#000" />
//       </View>

//       {/* Cards */}
//       <FlatList
//         data={cards}
//         keyExtractor={(item, index) => index.toString()}
//         contentContainerStyle={styles.cardContainer}
//         renderItem={({ item }) => (
//           <View style={styles.card}>
//             <Text style={styles.cardTitle}>{item}</Text>
//             <Text style={styles.cardText}>Body text.</Text>
//             <TouchableOpacity
//               style={styles.editIcon}
//               onPress={() => handleEdit(item)}
//             >
//               <Icon name="create-outline" size={18} color="#000" />
//             </TouchableOpacity>
//           </View>
//         )}
//         ListFooterComponent={
//           <View style={styles.resultCard}>
//             <Text style={styles.cropName}>Crop_Name</Text>
//             <Text style={styles.cropSubtitle}>Best Suitable Crop</Text>
//           </View>
//         }
//       />
//     </View>
//   );
// };

// export default CropRecommendationScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#CFFFD2",
//     paddingHorizontal: 12,
//     paddingTop: 16,
//   },
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     backgroundColor: "#6DE0E6",
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 12,
//   },
//   headerText: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#000",
//   },
//   cardContainer: {
//     paddingBottom: 20,
//   },
//   card: {
//     backgroundColor: "#fff",
//     borderRadius: 12,
//     padding: 12,
//     marginVertical: 6,
//     elevation: 2,
//     position: "relative",
//   },
//   cardTitle: {
//     fontWeight: "bold",
//     fontSize: 15,
//     marginBottom: 4,
//   },
//   cardText: {
//     fontSize: 13,
//     color: "#555",
//   },
//   editIcon: {
//     position: "absolute",
//     right: 10,
//     bottom: 10,
//   },
//   resultCard: {
//     backgroundColor: "#fff",
//     borderRadius: 12,
//     padding: 16,
//     marginTop: 12,
//     alignItems: "center",
//     elevation: 3,
//   },
//   cropName: {
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   cropSubtitle: {
//     fontSize: 13,
//     color: "#555",
//     marginTop: 4,
//   },
// });


//////////

//      TO WORK FOR EDIT BUTTON ACTUAL ENTER VALUE

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  Button,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const CropRecommendationScreen: React.FC = () => {
  const cards = [
    "Nitrogen (N)",
    "Phosphorus (P)",
    "Potassium (K)",
    "PH",
    "Humidity",
    "Temperature",
    "Rainfall",
  ];

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");

  const handleEdit = (label: string) => {
    setSelectedLabel(label);
    setModalVisible(true);
  };

  const handleSave = () => {
    console.log(`Saving ${selectedLabel}: ${inputValue}`);
    setModalVisible(false);
    setInputValue("");
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Crop Recommendation</Text>
        <Icon name="image-outline" size={26} color="#000" />
      </View>

      {/* Cards */}
      <FlatList
        data={cards}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.cardContainer}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item}</Text>
            <Text style={styles.cardText}>
              {item === selectedLabel && inputValue
                ? `${inputValue}`
                : "Body text."}
            </Text>
            <TouchableOpacity
              style={styles.editIcon}
              onPress={() => handleEdit(item)}
            >
              <Icon name="create-outline" size={18} color="#000" />
            </TouchableOpacity>
          </View>
        )}
        ListFooterComponent={
          <View style={styles.resultCard}>
            <Text style={styles.cropName}>Crop_Name</Text>
            <Text style={styles.cropSubtitle}>Best Suitable Crop</Text>
          </View>
        }
      />

      {/* Modal for Input */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Enter value for {selectedLabel}</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter value"
              value={inputValue}
              onChangeText={setInputValue}
              keyboardType="numeric"
            />
            <View style={styles.modalButtons}>
              <Button title="Cancel" onPress={() => setModalVisible(false)} />
              <Button title="Save" onPress={handleSave} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default CropRecommendationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#CFFFD2",
    paddingHorizontal: 12,
    paddingTop: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#6DE0E6",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  headerText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
  cardContainer: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
    elevation: 2,
    position: "relative",
  },
  cardTitle: {
    fontWeight: "bold",
    fontSize: 15,
    marginBottom: 4,
  },
  cardText: {
    fontSize: 13,
    color: "#555",
  },
  editIcon: {
    position: "absolute",
    right: 10,
    bottom: 10,
  },
  resultCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    alignItems: "center",
    elevation: 3,
  },
  cropName: {
    fontSize: 16,
    fontWeight: "bold",
  },
  cropSubtitle: {
    fontSize: 13,
    color: "#555",
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: "80%",
    elevation: 5,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
