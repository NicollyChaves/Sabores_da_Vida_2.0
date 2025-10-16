import { View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from '../Styles.js';


export default function Navbar() {
  return (
    <View style={styles.navbar}>
      <TouchableOpacity>
        <Ionicons name="home-outline" size={28} color="#3BD92C" />
      </TouchableOpacity>

      <TouchableOpacity>
        <Ionicons name="search-outline" size={28} color="#3BD92C" />
      </TouchableOpacity>

      <TouchableOpacity>
        <Ionicons name="heart-outline" size={28} color="#3BD92C" />
      </TouchableOpacity>

      <TouchableOpacity>
        <Ionicons name="chatbubble-outline" size={28} color="#3BD92C" />
      </TouchableOpacity>

      <TouchableOpacity>
        <Ionicons name="person-outline" size={28} color="#3BD92C" />
      </TouchableOpacity>
    </View>
  );
}
