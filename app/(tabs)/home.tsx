import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FemininoScreen from '../../src/screens/feminino';
import MasculinoScreen from '../../src/screens/masculino';

export default function InicioScreen() {
  const [abaAtiva, setAbaAtiva] = useState('masculino');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={[styles.tabButton, abaAtiva === 'masculino' && styles.tabButtonActive]} onPress={() => setAbaAtiva('masculino')}>
          <Text style={[styles.tabText, abaAtiva === 'masculino' && styles.tabTextActive]}>Produtos Masculinos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tabButton, abaAtiva === 'feminino' && styles.tabButtonActive]} onPress={() => setAbaAtiva('feminino')}>
          <Text style={[styles.tabText, abaAtiva === 'feminino' && styles.tabTextActive]}>Produtos Femininos</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>{abaAtiva === 'masculino' ? <MasculinoScreen /> : <FemininoScreen />}</View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  header: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingTop: 40, // Espaço para a barra de status do celular
    elevation: 4, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent', // Transparente quando inativo
  },
  tabButtonActive: {
    borderBottomColor: '#2F54EB', // Linha azul exata do Figma quando ativo
  },
  tabText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#888', // Cinza quando inativo
  },
  tabTextActive: {
    color: '#000', // Preto quando ativo
  },
  content: {
    flex: 1,
  },
});
