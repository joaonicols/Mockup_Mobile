import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { TextInput, Button, Card } from 'react-native-paper';

export default function Login() {
  const [email, setEmail] = React.useState('');
  const [senha, setSenha] = React.useState('');

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.titulo}>Login</Text>

          <TextInput
            label="Email:"
            placeholder="Digite seu email"
            left={<TextInput.Icon icon="email" />}
            right={<TextInput.Icon icon="close-circle-outline" />}
            maxLength={100}
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            style={styles.input}
          />

          <TextInput
            label="Senha:"
            placeholder="Digite sua senha"
            left={<TextInput.Icon icon="lock" />}
            right={<TextInput.Icon icon="eye" />}
            maxLength={100}
            value={senha}
            onChangeText={setSenha}
            mode="outlined"
            secureTextEntry
            style={styles.input}
          />

          <TouchableOpacity>
            <Text style={styles.linkEsqueceu}>Esqueceu sua senha?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoEntrar}>
            <Text style={styles.textoBotao}>Entrar</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.linkCadastro}>
              Não tem uma conta? <Text style={styles.negrito}>Cadastre-se</Text>
            </Text>
          </TouchableOpacity>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    paddingHorizontal: 20,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    paddingVertical: 10,
    borderRadius: 12,
    elevation: 5,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },
  input: {
    width: '100%',
    marginBottom: 15,
  },
  botaoEntrar: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    width: '100%',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  linkEsqueceu: {
    textAlign: 'right',
    color: '#007bff',
    marginBottom: 10,
  },
  linkCadastro: {
    marginTop: 20,
    textAlign: 'center',
    color: '#333',
  },
  negrito: {
    fontWeight: 'bold',
    color: '#007bff',
  },
});
