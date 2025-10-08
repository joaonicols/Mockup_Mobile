import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import { NavigationContainer } from '@react-navigation/native';

export default props => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.txtFonte}>Splash</Text>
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
  },
});
