import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Image, TouchableOpacity } from 'react-native';

//Dois inputs para receber os valores;
//Botões para no mínimo as 4 operações básicas;
//Exibição do resultado da operação selecionada.

export default function App() {
  const [v1, setV1] = useState('');
  const [v2, setV2] = useState('');
  const [resultado, setResultado] = useState('');

  const calculo = (op) => {
    if (v1 === '' || v2 === '') {
      setResultado('Preencha todos os campos por favor!!');
      return;
    }

    const n1 = Number(v1);
    const n2 = Number(v2);
    let res = 0;

    if (op === '+') {
      res = n1 + n2;
    } else if (op === '-') {
      res = n1 - n2;
    } else if (op === '*') {
      res = n1 * n2;
    } else if (op === '/') {
      if (n2 === 0) {
        setResultado('Divisão por zero não néh!');
        return;
      }
      res = n1 / n2;
    }

    setResultado('O resultado é: ' + res);
  };

  return (
    <View style={styles.container}>
      <Image source={require('./assets/a.png')} style={styles.logo} />

      <TextInput
        placeholder='Digite um número...'
        style={styles.input}
        keyboardType='default'
        onChangeText={setV1}
        value={v1}
      />

      <TextInput
        placeholder='Digite um número...'
        style={styles.input}
        keyboardType='default'
        onChangeText={setV2}
        value={v2}
      />

      <View style={styles.botoes1}>
        <TouchableOpacity style={styles.botao} onPress={() => calculo('+')}>
          <Text style={styles.botao}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={() => calculo('-')}>
          <Text style={styles.botao}>-</Text>
        </TouchableOpacity>
</View>

      <View style={styles.botoes2}>
        <TouchableOpacity style={styles.botao} onPress={() => calculo('*')}>
          <Text style={styles.botao}>x</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botao} onPress={() => calculo('/')}>
          <Text style={styles.botao}>÷</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.resultado}>{resultado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f4ee',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 0,
  },
  titulo: {
    fontSize: 25,
    color: 'black',
    fontWeight: '900',
    margin: 20,
  },
  subTexto: {
    fontSize: 16,
    color: 'black',
    fontWeight: '900',
  },
  logo: {
    width: 300,
    height: 300,
    margin: 10,
  },
  input: {
    backgroundColor: '#ffffff60',
    width: '60%',
    borderRadius: 15,
    borderWidth: 1,
    margin: 5,
  },
  botoes1: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '50%',
    marginTop: 20,
  },
  botoes2: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '50%',
    marginTop: 20,
  },
  botao: {
    backgroundColor: '#acb884',
    padding: 15,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize:20
    
  },
  resultado: {
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 30,
  },
});