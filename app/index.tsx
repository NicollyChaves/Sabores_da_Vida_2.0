import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useRouter } from "expo-router"; // ✅ expo-router
import { Ionicons } from "@expo/vector-icons"; // expo install @expo/vector-icons
import styles from './Styles';

export default function App() {
  const router = useRouter(); 

  return (
    <View style={styles.container}>
      <View style={styles.banner_index}></View>

      <Image
        source={require('../assets/images/undraw_cooking_j2pu.svg')}
        style={styles.imagem_inicio}
      />

      <Text style={styles.titulo_index}>Sabores da vida</Text>
      <Text style={styles.subtitulo}>“Receitas que transformam o dia a dia.”</Text>
      <Text style={styles.frase}>Deixe o app te guiar.</Text>

      
      <TouchableOpacity
        style={styles.botaoSeta}
        onPress={() => router.push("/screens/Login")} 
      >
        <Ionicons name="arrow-forward" size={24} color="#3BD92C" />
      </TouchableOpacity>
    </View>
  );
}
