import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';

export default props => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.txtFonte}>Login</Text>
      <TouchableOpacity>
        <Text>Entrar</Text>
      </TouchableOpacity>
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
