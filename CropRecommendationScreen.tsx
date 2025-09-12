
// import * as tf from '@tensorflow/tfjs';

// const model = await tf.loadLayersModel("C:\Users\Hariom\Desktop\Rnative\farmapp\android\app\src\main\assets\model.json")



import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  Button,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import * as tf from "@tensorflow/tfjs";
import "@tensorflow/tfjs-react-native"; // Important for React Native
import { bundleResourceIO } from "@tensorflow/tfjs-react-native"; 

const CropRecommendationScreen: React.FC = () => {
  const cards = ["Nitrogen (N)", "Phosphorus (P)", "Potassium (K)", "PH", "Humidity", "Temperature", "Rainfall"];

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [values, setValues] = useState<{ [key: string]: number }>({});
  const [model, setModel] = useState<tf.LayersModel | null>(null);
  const [predictedCrop, setPredictedCrop] = useState<string>("Crop_Name");

  // Load model on mount
  useEffect(() => {
    const loadModel = async () => {
      try {
        await tf.ready(); // Required for tfjs to work in RN
        const loadedModel = await tf.loadLayersModel(
          // NOTE: File path must be converted to a valid local URI
          // Use require or bundle assets properly
          bundleResourceIO(
            require("../../assets/model.json"),
            require("../../assets/group1-shard1of1.bin")
          )
        );
        setModel(loadedModel);
        console.log("Model loaded successfully");
      } catch (error) {
        console.error("Error loading model:", error);
      }
    };
    loadModel();
  }, []);

  const handleEdit = (label: string) => {
    setSelectedLabel(label);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (!selectedLabel) return;
    const numValue = parseFloat(inputValue);
    if (isNaN(numValue)) {
      Alert.alert("Invalid input", "Please enter a valid number");
      return;
    }
    setValues((prev) => ({ ...prev, [selectedLabel]: numValue }));
    setModalVisible(false);
    setInputValue("");
  };

  const handlePredict = async () => {
    if (!model) {
      Alert.alert("Error", "Model not loaded yet");
      return;
    }

    // Ensure all values are entered
    if (cards.some((card) => values[card] === undefined)) {
      Alert.alert("Missing Data", "Please enter all values before prediction.");
      return;
    }

    try {
      const inputArray = cards.map((card) => values[card]);
      const inputTensor = tf.tensor2d([inputArray]); // shape: [1,7]

      const prediction = model.predict(inputTensor) as tf.Tensor;
      const predictionData = await prediction.data();

      // Get index of max probability
      const maxIndex = predictionData.indexOf(Math.max(...predictionData));

      // Replace with your actual crop label list
      const cropLabels = [
        "Rice",
        "Wheat",
        "Maize",
        "Sugarcane",
        "Cotton",
        "Groundnut",
      ];

      setPredictedCrop(cropLabels[maxIndex] || "Unknown Crop");
    } catch (error) {
      console.error("Prediction error:", error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Crop Recommendation</Text>
        <Icon name="leaf-outline" size={26} color="#000" />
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
              {values[item] !== undefined ? values[item] : "Body text."}
            </Text>
            <TouchableOpacity style={styles.editIcon} onPress={() => handleEdit(item)}>
              <Icon name="create-outline" size={18} color="#000" />
            </TouchableOpacity>
          </View>
        )}
        ListFooterComponent={
          <>
            <TouchableOpacity style={styles.predictButton} onPress={handlePredict}>
              <Text style={styles.predictText}>Predict Crop</Text>
            </TouchableOpacity>

            <View style={styles.resultCard}>
              <Text style={styles.cropName}>{predictedCrop}</Text>
              <Text style={styles.cropSubtitle}>Best Suitable Crop</Text>
            </View>
          </>
        }
      />

      {/* Modal */}
      <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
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
  container: { flex: 1, backgroundColor: "#CFFFD2", paddingHorizontal: 12, paddingTop: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#6DE0E6",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  headerText: { fontSize: 18, fontWeight: "bold", color: "#000" },
  cardContainer: { paddingBottom: 20 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
    elevation: 2,
    position: "relative",
  },
  cardTitle: { fontWeight: "bold", fontSize: 15, marginBottom: 4 },
  cardText: { fontSize: 13, color: "#555" },
  editIcon: { position: "absolute", right: 10, bottom: 10 },
  predictButton: {
    backgroundColor: "#4CAF50",
    padding: 14,
    marginTop: 12,
    borderRadius: 12,
    alignItems: "center",
    elevation: 3,
  },
  predictText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  resultCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
    alignItems: "center",
    elevation: 3,
  },
  cropName: { fontSize: 16, fontWeight: "bold" },
  cropSubtitle: { fontSize: 13, color: "#555", marginTop: 4 },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.4)", justifyContent: "center", alignItems: "center" },
  modalContainer: { backgroundColor: "#fff", padding: 20, borderRadius: 10, width: "80%", elevation: 5 },
  modalTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 8, marginBottom: 12 },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
});







