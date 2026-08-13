import { router } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { login } from '../src/store/userSlice';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();

  const handleLogin = () => {
    if (email.trim() === '' || password.trim() === '') {
      alert('Por favor, informe um email e uma senha válidos.');
      return;
    }

    dispatch(login(email));

    router.replace('/home');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        {/* === METADE SUPERIOR (AZUL) === */}
        <SafeAreaView style={styles.topSection}>
          <View style={styles.logoContainer}>
            <Ionicons name='layers' size={32} color='#2F54EB' />
          </View>
          <Text style={styles.title}>Bem-vindo de volta!</Text>
          <Text style={styles.subtitle}>Insira seus dados para entrar na sua conta.</Text>
        </SafeAreaView>

        {/* === METADE INFERIOR (CARTÃO BRANCO) === */}
        <View style={styles.bottomSection}>
          {/* Campo de E-mail */}
          <Text style={styles.label}>E-mail</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder='Ex: seuemail@email.com'
              placeholderTextColor='#A0A0A0'
              keyboardType='email-address'
              autoCapitalize='none'
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Campo de Senha com Ícone */}
          <Text style={styles.label}>Senha</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder='Sua senha'
              placeholderTextColor='#A0A0A0'
              secureTextEntry={!showPassword} // Alterna a visibilidade
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={22} color='#A0A0A0' />
            </TouchableOpacity>
          </View>

          {/* Link "Esqueceu a senha" */}
          <TouchableOpacity>
            <Text style={styles.forgotPassword}>Esqueceu a senha?</Text>
          </TouchableOpacity>

          {/* Botão Entrar */}
          <TouchableOpacity style={styles.button} onPress={handleLogin} activeOpacity={0.8}>
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>

          {/* Rodapé de Cadastro */}
          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>Não tem uma conta?</Text>
            <TouchableOpacity>
              <Text style={styles.footerLink}>Cadastre-se</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2F54EB', // Azul idêntico ao Figma
  },
  topSection: {
    flex: 0.45, // Ocupa 45% da tela
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logoContainer: {
    width: 60,
    height: 60,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    transform: [{ rotate: '45deg' }], // Efeito de losango no ícone
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#E0E8FF',
    textAlign: 'center',
  },
  bottomSection: {
    flex: 0.55, // Ocupa os 55% restantes
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30, // Bordas arredondadas do cartão
    borderTopRightRadius: 30,
    paddingHorizontal: 25,
    paddingTop: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F7FA', // Cinza claro dos inputs do Figma
    borderRadius: 10,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E8ECEF',
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#333333',
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    color: '#2F54EB',
    fontWeight: '700',
    fontSize: 13,
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#2F54EB',
    borderRadius: 10,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
    elevation: 3, // Sombra para Android
    shadowColor: '#2F54EB', // Sombra para iOS
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    color: '#666666',
    fontSize: 14,
  },
  footerLink: {
    color: '#2F54EB',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});
