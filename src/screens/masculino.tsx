import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import api from '../../src/services/api';

interface Produto {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  thumbnail: string;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - 50) / 2;

export default function MasculinoScreen() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    buscarProdutos();
  }, []);

  const buscarProdutos = async () => {
    try {
      const [camisas, sapatos, relogios] = await Promise.all([
        api.get('/products/category/mens-shirts'),
        api.get('/products/category/mens-shoes'),
        api.get('/products/category/mens-watches'),
      ]);

      const todosProdutos = [...camisas.data.products, ...sapatos.data.products, ...relogios.data.products];

      setProdutos(todosProdutos);
    } catch (error) {
      console.error('Erro ao buscar produtos masculinos: ', error);
      alert('Não foi possivel carregar os produtos.');
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({ item }: { item: Produto }) => {
    const precoAtual = (item.price - item.price * (item.discountPercentage / 100)).toFixed(2);
    return (
      <TouchableOpacity style={styles.card} onPress={() => router.push(`/produto/${item.id}`)} activeOpacity={0.8}>
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.thumbnail }} style={styles.imagem} resizeMode='contain' />
        </View>
        <View style={styles.info}>
          <Text style={styles.titulo} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.descricao} numberOfLines={3}>
            {item.description}
          </Text>

          <View style={styles.precoContainer}>
            <Text style={styles.preco}>R$ {precoAtual.replace('.', ',')}</Text>
            {item.discountPercentage > 0 && <Text style={styles.precoAntigo}>R$ {item.price.toFixed(2).replace('.', ',')}</Text>}
          </View>
        </View>
      </TouchableOpacity>
    );
  };
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size='large' color='#007BFF' />
        <Text style={styles.loadingText}>A carregar catálogo...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555',
  },
  lista: {
    padding: 15,
    paddingBottom: 30,
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginBottom: 15,
    width: cardWidth,
    borderWidth: 1,
    borderColor: '#E8E8E8', // Borda subtil conforme o Figma
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    height: 140,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  imagem: {
    width: '80%',
    height: '80%',
  },
  info: {
    padding: 12,
  },
  titulo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 6,
  },
  descricao: {
    fontSize: 11,
    color: '#777',
    marginBottom: 12,
    lineHeight: 16,
  },
  precoContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
  },
  preco: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#000',
    marginRight: 6,
  },
  precoAntigo: {
    fontSize: 11,
    color: '#999',
    textDecorationLine: 'line-through',
  },
});
