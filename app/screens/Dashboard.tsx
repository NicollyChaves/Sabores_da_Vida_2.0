import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList } from 'react-native';
import styles from '../Styles.js';
import { categorias } from "../data/categorias";
import Navbar from '../components/navbar';
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons"; // biblioteca de ícones do Expo

export default function Dashboard() {

    const renderItem = ({ item }: any) => (
        <TouchableOpacity style={styles.card}>
            <Image source={item.imagem} style={styles.imagem_card} />
            <Text style={styles.texto_card}>{item.nome}</Text>
        </TouchableOpacity>
    );

    const renderSugestao = ({ item }: any) => (
        <TouchableOpacity style={styles.card_sugestao}>
            <Image source={item.imagem} style={styles.imagem_card_sugestao} />
            <Text style={styles.texto_card_sugestao}>{item.nome}</Text>
        </TouchableOpacity>
    );

    return (

        <View style={styles.container}>

            <Text style={styles.Titulo_Empresa}>Sabores</Text>
            <Text style={styles.Titulo_Empresa_Sub}>da vida</Text>


            <Image
                source={require('../../assets/images/banner.png')}
                style={styles.banner}
            />

            <FlatList

                horizontal={true}
                data={categorias}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                style={{ width: '85%' }}

            />

            <Text style={styles.titulo_secundario}>Sugestões</Text>

            <FlatList

                horizontal={true}
                data={categorias}
                keyExtractor={(item) => item.id}
                renderItem={renderSugestao}
                style={{ width: '85%' }}

            />

            <Navbar />

        </View>

    );
};