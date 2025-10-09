import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import { NavigationContainer } from '@react-navigation/native';

export default props => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/logo_corinthians.png')}
        style={styles.logo}
      />
      <Text style={styles.txtFonte}>SCCP</Text>
      <Button onPressIn={() => navigation.navigate('Login')}>
        Ir para o Login
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  txtFonte: {
    fontSize: 30,
    paddingBottom: 10,
  },

  logo: {
    width: 150,
    height: 150,
    marginBottom: 20, // espaço entre imagem e texto
    marginTop: -50, // sobe a imagem um pouco
  },
});
