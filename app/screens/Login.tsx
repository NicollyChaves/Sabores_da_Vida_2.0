import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
import { Link, useRouter } from "expo-router";
import styles from '../Styles';
import { Ionicons } from "@expo/vector-icons"; // biblioteca de ícones do Expo



export default function Login() {

  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/undraw_barbecue_k11q.svg')} // caminho da imagem local
        style={styles.imagem_login}
      />
      <Text style={styles.titulo}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="E-mail:"
      />
      <TextInput
        style={styles.input}
        placeholder="Senha:"
        secureTextEntry={!senhaVisivel}
      />

      <TouchableOpacity style={styles.iconLogin} onPress={() => setSenhaVisivel(!senhaVisivel)}>
        <Ionicons
          name={senhaVisivel ? "eye-off" : "eye"}
          size={20}
          color="black"
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao} onPress={() => router.push('/screens/Dashboard')}>
        <Text style={styles.botaoTexto}>Entrar</Text>
      </TouchableOpacity>

      <Text style={styles.texto}>
        Não tem cadastro?{' '}
        <Link href="/screens/Cadastro" asChild>
          <TouchableOpacity>
            <Text style={styles.link}>Cadastrar-se</Text>
          </TouchableOpacity>
        </Link>
      </Text>

    </View>
  );
}
