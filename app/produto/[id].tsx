import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Ionicons } from '@expo/vector-icons';
import api from '../../src/services/api';

interface Produto {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  thumbnail: string;
}

export default function ProdutoScreen({ params }: { params: { id: string } }) {
  const { id } = useLocalSearchParams();
  const [produto, setProduto] = useState<Produto | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    buscarDetalhesDoProduto();
  }, [id]);

  const buscarDetalhesDoProduto = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      setProduto(response.data);
    } catch (error) {
      console.error('Erro ao buscar produto: ', error);
      alert('Não foi possivel carregar o produto.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size='large' color='#2F54EB' />
        <Text style={styles.loadingText}>carregando...</Text>
      </View>
    );
  }

  if (!produto) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Produto não encontrado.</Text>
      </View>
    );
  }

  const precoAtual = (produto.price - produto.price * (produto.discountPercentage / 100)).toFixed(2);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name='arrow-back' size={28} color='#000' />
          </TouchableOpacity>
        </View>

        {/* Imagem do Produto em Destaque */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: produto.thumbnail }} style={styles.imagem} resizeMode='contain' />
        </View>

        {/* Informações do Produto */}
        <View style={styles.infoContainer}>
          <Text style={styles.titulo}>{produto.title}</Text>

          <View style={styles.precoContainer}>
            {/* Preço com desconto a vermelho, conforme a imagem do Figma */}
            <Text style={styles.precoAtual}>R$ {precoAtual.replace('.', ',')}</Text>
            {produto.discountPercentage > 0 && <Text style={styles.precoAntigo}>R$ {produto.price.toFixed(2).replace('.', ',')}</Text>}
          </View>

          <Text style={styles.descricao}>{produto.description}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 40, // Espaço para a barra de status
    paddingBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  imageContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#F8F9FA', // Fundo cinzento muito claro para destacar o produto
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  imagem: {
    width: '80%',
    height: '80%',
  },
  infoContainer: {
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  precoContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 20,
  },
  precoAtual: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#C62828', // Vermelho escuro conforme o layout
    marginRight: 10,
  },
  precoAntigo: {
    fontSize: 16,
    color: '#888',
    textDecorationLine: 'line-through',
    fontWeight: 'bold',
  },
  descricao: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
});
