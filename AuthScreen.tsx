// import React, { useState } from "react";
// import { supabase } from "./supabaseClient"; // 👈 import supabase
// import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity } from "react-native";
// import { NativeStackNavigationProp } from "@react-navigation/native-stack";
// import { useNavigation } from "@react-navigation/native";

// const AuthScreen = () => {
//   const [mode, setMode] = useState<"phone" | "email" | null>(null);
//   const [phone, setPhone] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Register / Login</Text>

//       {/* Options */}
//       {mode === null && (
//         <View style={styles.choiceBox}>
//           <TouchableOpacity
//             style={styles.choiceBtn}
//             onPress={() => setMode("phone")}
//           >
//             <Text style={styles.choiceText}>📱 Continue with Phone</Text>
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={styles.choiceBtn}
//             onPress={() => setMode("email")}
//           >
//             <Text style={styles.choiceText}>📧 Continue with Email</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       {/* Phone Registration */}
//       {mode === "phone" && (
//         <View style={styles.formBox}>
//           <Text style={styles.label}>Phone Number</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter phone number"
//             keyboardType="phone-pad"
//             value={phone}
//             onChangeText={setPhone}
//           />
//           <Button title="Register with Phone" onPress={() => {}} />
//           <TouchableOpacity onPress={() => setMode(null)}>
//             <Text style={styles.backText}>⬅ Back</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       {/* Email Registration */}
//       {mode === "email" && (
//         <View style={styles.formBox}>
//           <Text style={styles.label}>Email</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter email"
//             value={email}
//             onChangeText={setEmail}
//           />

//           <Text style={styles.label}>Password</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter password"
//             secureTextEntry
//             value={password}
//             onChangeText={setPassword}
//           />

//           <Button title="Register with Email" onPress={() => {}} />
//           <TouchableOpacity onPress={() => setMode(null)}>
//             <Text style={styles.backText}>⬅ Back</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#c8f7c5",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     marginBottom: 30,
//   },
//   choiceBox: {
//     width: "100%",
//     alignItems: "center",
//   },
//   choiceBtn: {
//     backgroundColor: "#2e7d32",
//     padding: 15,
//     borderRadius: 12,
//     width: "80%",
//     marginVertical: 10,
//   },
//   choiceText: {
//     color: "white",
//     textAlign: "center",
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   formBox: {
//     width: "100%",
//     backgroundColor: "white",
//     padding: 20,
//     borderRadius: 15,
//     elevation: 3,
//   },
//   label: {
//     fontSize: 14,
//     marginBottom: 5,
//     fontWeight: "500",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 15,
//   },
//   backText: {
//     marginTop: 15,
//     color: "#2e7d32",
//     textAlign: "center",
//   },
// });

// export default AuthScreen;

//////////////////////////////////////////////////////////////////////////////////////////////////////////////
// import React, { useState } from "react";
// import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, Alert } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import { account, ID } from "./appwriteConfig";

// const AuthScreen = () => {
//   const [mode, setMode] = useState<"phone" | "email" | null>(null);
//   const [phone, setPhone] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigation = useNavigation();

//   // Email registration
//   const handleEmailRegister = async () => {
//     try {
//       await account.create(ID.unique(), email, password);
//       Alert.alert("Success", "Account created successfully!");
//       navigation.navigate("Home" as never);
//     } catch (err: any) {
//       Alert.alert("Error", err.message);
//     }
//   };

//   // Email login
//   const handleEmailLogin = async () => {
//     try {
//       await account.createEmailPasswordSession(email, password);
//       Alert.alert("Success", "Logged in successfully!");
//       navigation.navigate("Home" as never);
//     } catch (err: any) {
//       Alert.alert("Error", err.message);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Register / Login</Text>

//       {/* Options */}
//       {mode === null && (
//         <View style={styles.choiceBox}>
//           <TouchableOpacity style={styles.choiceBtn} onPress={() => setMode("phone")}>
//             <Text style={styles.choiceText}>📱 Continue with Phone</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.choiceBtn} onPress={() => setMode("email")}>
//             <Text style={styles.choiceText}>📧 Continue with Email</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       {/* Phone Registration (Appwrite requires OTP flow) */}
//       {mode === "phone" && (
//         <View style={styles.formBox}>
//           <Text style={styles.label}>Phone Number</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter phone number"
//             keyboardType="phone-pad"
//             value={phone}
//             onChangeText={setPhone}
//           />
//           <Button title="(Setup OTP later)" onPress={() => Alert.alert("Coming Soon", "Phone auth via Appwrite requires OTP flow.")} />
//           <TouchableOpacity onPress={() => setMode(null)}>
//             <Text style={styles.backText}>⬅ Back</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       {/* Email Registration */}
//       {mode === "email" && (
//         <View style={styles.formBox}>
//           <Text style={styles.label}>Email</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter email"
//             value={email}
//             onChangeText={setEmail}
//           />

//           <Text style={styles.label}>Password</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter password"
//             secureTextEntry
//             value={password}
//             onChangeText={setPassword}
//           />

//           <Button title="Register with Email" onPress={handleEmailRegister} />
//           <View style={{ marginVertical: 10 }} />
//           <Button title="Login with Email" onPress={handleEmailLogin} />

//           <TouchableOpacity onPress={() => setMode(null)}>
//             <Text style={styles.backText}>⬅ Back</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#c8f7c5",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     marginBottom: 30,
//   },
//   choiceBox: {
//     width: "100%",
//     alignItems: "center",
//   },
//   choiceBtn: {
//     backgroundColor: "#2e7d32",
//     padding: 15,
//     borderRadius: 12,
//     width: "80%",
//     marginVertical: 10,
//   },
//   choiceText: {
//     color: "white",
//     textAlign: "center",
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   formBox: {
//     width: "100%",
//     backgroundColor: "white",
//     padding: 20,
//     borderRadius: 15,
//     elevation: 3,
//   },
//   label: {
//     fontSize: 14,
//     marginBottom: 5,
//     fontWeight: "500",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 15,
//   },
//   backText: {
//     marginTop: 15,
//     color: "#2e7d32",
//     textAlign: "center",
//   },
// });

// export default AuthScreen;


/////////////////////////////////////////////////////////////

// import React, { useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   Button,
//   StyleSheet,
//   TouchableOpacity,
//   Alert,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import { open } from "react-native-quick-sqlite";

// // Open SQLite database
// const db = open({ name: "OfflineAuth.db" });

// // Create table once
// db.execute(
//   `CREATE TABLE IF NOT EXISTS users (
//       id INTEGER PRIMARY KEY AUTOINCREMENT,
//       email TEXT UNIQUE,
//       password_hash TEXT
//     );`
// );

// const AuthScreen = () => {
//   const [mode, setMode] = useState<"email" | null>(null);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigation = useNavigation();

//   useEffect(() => {
//     // Create table if not exists
//     db.transaction((tx) => {
//       tx.executeSql(
//         `CREATE TABLE IF NOT EXISTS users (
//           id INTEGER PRIMARY KEY AUTOINCREMENT,
//           email TEXT UNIQUE,
//           password_hash TEXT
//         );`
//       );
//     });
//   }, []);

//   const hashPassword = (pw: string) => CryptoJS.SHA256(pw).toString();

//   // Email registration
//   const handleEmailRegister = () => {
//     const pwHash = hashPassword(password);
//     db.transaction((tx) => {
//       tx.executeSql(
//         "INSERT INTO users (email, password_hash) VALUES (?, ?);",
//         [email, pwHash],
//         () => {
//           Alert.alert("Success", "Account created successfully!");
//           navigation.navigate("Home" as never);
//         },
//         (_, err) => {
//           Alert.alert("Error", "Email already exists");
//           return false;
//         }
//       );
//     });
//   };

//   // Email login
//   const handleEmailLogin = () => {
//     const pwHash = hashPassword(password);
//     db.transaction((tx) => {
//       tx.executeSql(
//         "SELECT * FROM users WHERE email=? AND password_hash=?;",
//         [email, pwHash],
//         (_, { rows }) => {
//           if (rows.length > 0) {
//             Alert.alert("Success", "Logged in successfully!");
//             navigation.navigate("Home" as never);
//           } else {
//             Alert.alert("Error", "Invalid credentials");
//           }
//         }
//       );
//     });
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Register / Login</Text>

//       {/* Options */}
//       {mode === null && (
//         <View style={styles.choiceBox}>
//           <TouchableOpacity
//             style={styles.choiceBtn}
//             onPress={() => setMode("email")}
//           >
//             <Text style={styles.choiceText}>📧 Continue with Email</Text>
//           </TouchableOpacity>
//         </View>
//       )}

//       {/* Email Registration/Login */}
//       {mode === "email" && (
//         <View style={styles.formBox}>
//           <Text style={styles.label}>Email</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter email"
//             value={email}
//             onChangeText={setEmail}
//           />

//           <Text style={styles.label}>Password</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter password"
//             secureTextEntry
//             value={password}
//             onChangeText={setPassword}
//           />

//           <Button title="Register with Email" onPress={handleEmailRegister} />
//           <View style={{ marginVertical: 10 }} />
//           <Button title="Login with Email" onPress={handleEmailLogin} />

//           <TouchableOpacity onPress={() => setMode(null)}>
//             <Text style={styles.backText}>⬅ Back</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#c8f7c5",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 20,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: "bold",
//     marginBottom: 30,
//   },
//   choiceBox: {
//     width: "100%",
//     alignItems: "center",
//   },
//   choiceBtn: {
//     backgroundColor: "#2e7d32",
//     padding: 15,
//     borderRadius: 12,
//     width: "80%",
//     marginVertical: 10,
//   },
//   choiceText: {
//     color: "white",
//     textAlign: "center",
//     fontSize: 16,
//     fontWeight: "600",
//   },
//   formBox: {
//     width: "100%",
//     backgroundColor: "white",
//     padding: 20,
//     borderRadius: 15,
//     elevation: 3,
//   },
//   label: {
//     fontSize: 14,
//     marginBottom: 5,
//     fontWeight: "500",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 10,
//     marginBottom: 15,
//   },
//   backText: {
//     marginTop: 15,
//     color: "#2e7d32",
//     textAlign: "center",
//   },
// });

// export default AuthScreen;
// *\



import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { open } from "react-native-quick-sqlite";
import CryptoJS from "crypto-js";

// Open Quick-SQLite database
const db = open({ name: "OfflineAuth.db" });

const AuthScreen = () => {
  const [mode, setMode] = useState<"email" | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigation = useNavigation();

  useEffect(() => {
    // Create table if it doesn't exist
    db.execute(
      `CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT UNIQUE,
          password_hash TEXT
        );`
    );
  }, []);

  const hashPassword = (pw: string) => CryptoJS.SHA256(pw).toString();

  // Email registration
  const handleEmailRegister = () => {
    const pwHash = hashPassword(password);
    try {
      db.execute(
        "INSERT INTO users (email, password_hash) VALUES (?, ?);",
        [email, pwHash]
      );
      Alert.alert("Success", "Account created successfully!");
      navigation.navigate("Home" as never);
    } catch (error: any) {
      if (error.message.includes("UNIQUE constraint failed")) {
        Alert.alert("Error", "Email already exists");
      } else {
        Alert.alert("Error", error.message);
      }
    }
  };

  // Email login
  const handleEmailLogin = () => {
    const pwHash = hashPassword(password);
    try {
      const result = db.execute(
        "SELECT * FROM users WHERE email=? AND password_hash=?;",
        [email, pwHash]
      );
       
      // ✅ Explicitly tell TypeScript rows will be an array
       const rows: any[] = (result && Array.isArray(result.rows)) ? result.rows : [];
      if (rows.length > 0) {
        Alert.alert("Success", "Logged in successfully!");
        navigation.navigate("Home" as never);
      } else {
        Alert.alert("Error", "Invalid credentials");
      }
    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register / Login</Text>

      {/* Mode Selection */}
      {mode === null && (
        <View style={styles.choiceBox}>
          <TouchableOpacity
            style={styles.choiceBtn}
            onPress={() => setMode("email")}
          >
            <Text style={styles.choiceText}>📧 Continue with Email</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Email Form */}
      {mode === "email" && (
        <View style={styles.formBox}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter email"
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Button title="Register with Email" onPress={handleEmailRegister} />
          <View style={{ marginVertical: 10 }} />
          <Button title="Login with Email" onPress={handleEmailLogin} />

          <TouchableOpacity onPress={() => setMode(null)}>
            <Text style={styles.backText}>⬅ Back</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#c8f7c5",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
  },
  choiceBox: {
    width: "100%",
    alignItems: "center",
  },
  choiceBtn: {
    backgroundColor: "#2e7d32",
    padding: 15,
    borderRadius: 12,
    width: "80%",
    marginVertical: 10,
  },
  choiceText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
  formBox: {
    width: "100%",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    marginBottom: 5,
    fontWeight: "500",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  backText: {
    marginTop: 15,
    color: "#2e7d32",
    textAlign: "center",
  },
});

export default AuthScreen;



