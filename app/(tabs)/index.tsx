import { StyleSheet, Image, TextInput, Button } from 'react-native';
import { useState } from 'react';
import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';

export default function TabOneScreen() {
    const [nome, atualizaNome] = useState ('Pedro');
    const [sobrenome, atualizaSobrenome] = useState ('Silva');
    const [cpf, atualizaCpf] = useState ('41552755894');
    const [telefone, atualizaTelefone] = useState('(11) 3325-5577');
    const [email, atualizaEmail] = useState('exemplo@mail.com');
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aba um</Text>
      <View style={styles.separator} lightColor="#eee" darkColor="rgba(255,255,255,0.1)" />
      <Image
        source={require('@/assets/images/images.png')}
        />
        <TextInput
        style={{
          fontSize: 30
        }}
        value={nome}
        onChangeText={atualizaNome}
        inputMode='text'
        />
        <TextInput
        style={{
          fontSize: 30
        }}
        value={sobrenome}
        onChangeText={atualizaSobrenome}
        inputMode='text'
        />
        <TextInput
        style={{
          fontSize: 30
        }}
        value={cpf}
        onChangeText={atualizaCpf}
        inputMode='numeric'
        />
        <TextInput
        style={{
          fontSize: 30
        }}
        value={telefone}
        onChangeText={atualizaTelefone}
        inputMode='numeric'
      />
      <TextInput
        style={{
          fontSize: 30
        }}
        value={email}
        onChangeText={atualizaEmail}
        inputMode='email'
        />
      <Button
        title='ENVIAR'
        onPress={() => {alert(nome + ' ' + sobrenome + '  ' + cpf + '  ' + telefone + '  ' + email) }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: '80%',
  },
});
