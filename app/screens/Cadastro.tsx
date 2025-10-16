import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
import styles from '../Styles.js';
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons"; // biblioteca de ícones do Expo


export default function Cadastro() {

  const [senhaVisivel, setSenhaVisivel] = useState(false);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/undraw_chef_yoa7.svg')} // caminho da imagem local
        style={styles.imagem_cadastro}
      />
      <Text style={styles.titulo}>Criar Conta</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome:"
      />
      <TextInput
        style={styles.input}
        placeholder="E-mail:"
      />
      <TextInput
        style={styles.input}
        placeholder="Senha:"
        secureTextEntry={!senhaVisivel}
      />

      <TouchableOpacity style={styles.iconCadastro} onPress={() => setSenhaVisivel(!senhaVisivel)}>
        <Ionicons
          name={senhaVisivel ? "eye-off" : "eye"}
          size={20}
          color="black"
        />
      </TouchableOpacity>

      <TouchableOpacity style={styles.botao}>
        <Text style={styles.botaoTexto}>Cadastrar</Text>
      </TouchableOpacity>

      <Text style={styles.texto}>
        Já tem cadastro?{' '}
        <Link href="/screens/Login" asChild>
          <TouchableOpacity>
            <Text style={styles.link}>Logar-se</Text>
          </TouchableOpacity>
        </Link>
      </Text>

    </View>
  );
}


