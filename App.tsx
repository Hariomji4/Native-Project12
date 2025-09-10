// import React, { useState } from "react";
// import { View, Text, StyleSheet } from "react-native";
// import { Picker } from "@react-native-picker/picker";
// import "./i18n"; // import our i18n config
// import { useTranslation } from "react-i18next";

// const App = () => {
//   const { t, i18n } = useTranslation();
//   const [selectedLanguage, setSelectedLanguage] = useState("en");

//   const languages = [
//     { code: "en", label: "English" },
//     { code: "hi", label: "Hindi" },
//     { code: "sat", label: "Santali" },
//     { code: "hoc", label: "Ho" },
    
//   { code: "en", label: "English" },
//   { code: "hi", label: "Hindi" },
//   { code: "sat", label: "Santali" },
//   { code: "hoc", label: "Ho" },
//   { code: "nagpuri", label: "Nagpuri (Sadri)" },
//   { code: "khortha", label: "Khortha" },
//   { code: "mundari", label: "Mundari" },
//   { code: "kurukh", label: "Kurukh (Oraon)" },


//     // Add more codes for Mundari, Kurukh, Nagpuri, Khortha etc.
//   ];

//   const handleChangeLanguage = (langCode: string) => {
//     setSelectedLanguage(langCode);
//     i18n.changeLanguage(langCode);
//   };

//   return (
//     <View style={styles.container}>
//       {/* Welcome box */}
//       <View style={styles.welcomeBox}>
//         <Text style={styles.title}>{t("welcome")}</Text>
//         <Text style={styles.subtitle}>{t("tagline")}</Text>
//       </View>

//       {/* Dropdown */}
//       <Text style={styles.label}>{t("choose")}</Text>
//       <View style={styles.pickerBox}>
//         <Picker
//           selectedValue={selectedLanguage}
//           onValueChange={(itemValue) => handleChangeLanguage(itemValue)}
//         >
//           {languages.map((lang, idx) => (
//             <Picker.Item key={idx} label={lang.label} value={lang.code} />
//           ))}
//         </Picker>
//       </View>
//     </View>
//   );
// };

// export default App;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#c8f7c5",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 20,
//   },
//   welcomeBox: {
//     backgroundColor: "white",
//     padding: 15,
//     borderRadius: 15,
//     marginBottom: 30,
//     elevation: 5,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: "bold",
//     textAlign: "center",
//   },
//   subtitle: {
//     fontSize: 14,
//     textAlign: "center",
//     marginTop: 5,
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 10,
//   },
//   pickerBox: {
//     borderWidth: 1,
//     borderColor: "#000",
//     borderRadius: 8,
//     width: "80%",
//     backgroundColor: "white",
//   },
// });

// import React, { useState } from "react";
// import { View, Text, StyleSheet, Button } from "react-native";
// import { Picker } from "@react-native-picker/picker";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import "./i18n";
// import AuthScreen from "./AuthScreen";
// import HomeScreen from "./HomeScreen";
// import { useTranslation } from "react-i18next";

// const Stack = createNativeStackNavigator();

// const LanguageScreen = ({ navigation }: any) => {
//   const { t, i18n } = useTranslation();
//   const [selectedLanguage, setSelectedLanguage] = useState("en");

//   const languages = [
//     { code: "en", label: "English" },
//     { code: "hi", label: "Hindi" },
//     { code: "sat", label: "Santali" },
//     { code: "hoc", label: "Ho" },
//     { code: "nagpuri", label: "Nagpuri (Sadri)" },
//     { code: "khortha", label: "Khortha" },
//     { code: "mundari", label: "Mundari" },
//     { code: "kurukh", label: "Kurukh (Oraon)" },
//   ];

//   const handleChangeLanguage = (langCode: string) => {
//     setSelectedLanguage(langCode);
//     i18n.changeLanguage(langCode);
//   };

//   return (
//     <View style={styles.container}>
//       {/* Welcome box */}
//       <View style={styles.welcomeBox}>
//         <Text style={styles.title}>{t("welcome")}</Text>
//         <Text style={styles.subtitle}>{t("tagline")}</Text>
//       </View>

//       {/* Dropdown */}
//       <Text style={styles.label}>{t("choose")}</Text>
//       <View style={styles.pickerBox}>
//         <Picker
//           selectedValue={selectedLanguage}
//           onValueChange={(itemValue) => handleChangeLanguage(itemValue)}
//         >
//           {languages.map((lang, idx) => (
//             <Picker.Item key={idx} label={lang.label} value={lang.code} />
//           ))}
//         </Picker>
//       </View>

//       {/* Next Button */}
//       <View style={{ marginTop: 30 }}>
//         <Button
//           title="Next"
//           onPress={() => navigation.navigate("Auth")}
//           color="#2e7d32"
//         />
//       </View>
//     </View>
//   );
// };

// // const AuthScreen = () => {
// //   return (
// //     <View style={styles.container}>
// //       <Text style={styles.title}>Authentication Page</Text>
// //       <Text style={styles.subtitle}>Here you can add Login/Signup later</Text>
// //     </View>
// //   );
// // };

// export default function App() {
//   return (
//     <NavigationContainer >
//       <Stack.Navigator initialRouteName="Language">
//         <Stack.Screen
//           name="Language"
//           component={LanguageScreen}
//           options={{ headerShown: false }}
//         />
//         <Stack.Screen
//           name="Auth"
//           component={AuthScreen}
//           options={{ title: "Authentication" }}
//         />
//         <Stack.Screen
//           name="Home"
//           component={HomeScreen}
//           options={{ headerShown: false }} // hide header for clean UI
//         />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#c8f7c5",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 20,
//   },
//   welcomeBox: {
//     backgroundColor: "white",
//     padding: 15,
//     borderRadius: 15,
//     marginBottom: 30,
//     elevation: 5,
//   },
//   title: {
//     fontSize: 18,
//     fontWeight: "bold",
//     textAlign: "center",
//   },
//   subtitle: {
//     fontSize: 14,
//     textAlign: "center",
//     marginTop: 5,
//   },
//   label: {
//     fontSize: 16,
//     marginBottom: 10,
//   },
//   pickerBox: {
//     borderWidth: 1,
//     borderColor: "#000",
//     borderRadius: 8,
//     width: "80%",
//     backgroundColor: "white",
//   },
// });

////////////upper one was best running one

import React, { useState } from "react";
import { View, Text, StyleSheet, Button } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import "./i18n";
import AuthScreen from "./AuthScreen";
import HomeScreen from "./HomeScreen";
import { useTranslation } from "react-i18next";
import CropRecommendationScreen from "./CropRecommendationScreen";

export type RootStackParamList = {
  Language: undefined;
  Auth: undefined;
  Home: undefined;
  CropRecommendation: undefined; // we'll add this screen later
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type LanguageScreenProps = {
  navigation: any; // we will type this better using NativeStackNavigationProp
};

const LanguageScreen: React.FC<LanguageScreenProps> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const [selectedLanguage, setSelectedLanguage] = useState("en");

  const languages = [
    { code: "en", label: "English" },
    { code: "hi", label: "Hindi" },
    { code: "sat", label: "Santali" },
    { code: "hoc", label: "Ho" },
    { code: "nagpuri", label: "Nagpuri (Sadri)" },
    { code: "khortha", label: "Khortha" },
    { code: "mundari", label: "Mundari" },
    { code: "kurukh", label: "Kurukh (Oraon)" },
  ];

  const handleChangeLanguage = (langCode: string) => {
    setSelectedLanguage(langCode);
    i18n.changeLanguage(langCode);
  };

  return (
    <View style={styles.container}>
      {/* Welcome box */}
      <View style={styles.welcomeBox}>
        <Text style={styles.title}>{t("welcome")}</Text>
        <Text style={styles.subtitle}>{t("tagline")}</Text>
      </View>

      {/* Dropdown */}
      <Text style={styles.label}>{t("choose")}</Text>
      <View style={styles.pickerBox}>
        <Picker
          selectedValue={selectedLanguage}
          onValueChange={(itemValue) => handleChangeLanguage(itemValue)}
        >
          {languages.map((lang, idx) => (
            <Picker.Item key={idx} label={lang.label} value={lang.code} />
          ))}
        </Picker>
      </View>

      {/* Next Button */}
      <View style={{ marginTop: 30 }}>
        <Button
          title="Next"
          onPress={() => navigation.navigate("Auth")}
          color="#2e7d32"
        />
      </View>
    </View>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Language">
        <Stack.Screen
          name="Language"
          component={LanguageScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Auth"
          component={AuthScreen}
          options={{ title: "Authentication" }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CropRecommendation"
          component={CropRecommendationScreen}
          options={{ title: "Suitable Crop" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#c8f7c5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  welcomeBox: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 15,
    marginBottom: 30,
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 5,
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
  },
  pickerBox: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 8,
    width: "80%",
    backgroundColor: "white",
  },
});

