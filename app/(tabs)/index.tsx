import { StyleSheet, Image, TextInput, Button, ActivityIndicator } from 'react-native';
import { useState } from 'react';

import PersonRequests from '@/services/api/PersonRequests';

import EditScreenInfo from '@/components/EditScreenInfo';
import { Text, View } from '@/components/Themed';
import { blue } from 'react-native-reanimated/lib/typescript/Colors';

export default function TabOneScreen() {
    const [nome, atualizaNome] = useState ('Pedro');
    const [sobrenome, atualizaSobrenome] = useState ('Silva');
    const [cpf, atualizaCpf] = useState ('41552755894');
    const [telefone, atualizaTelefone] = useState('(11) 3325-5577');
    const [email, atualizaEmail] = useState('exemplo@mail.com');
    const [carregando, atualizaCarregando] = useState(false);

    async function enviarFormulario(
      person: {
        nome: string;
        sobrenome: string;
        cpf: string;
        telefone: string;
        email: string;
      }
     ) {
      atualizaCarregando(true);
      try {
        const respostaPerson = await PersonRequests.postPerson(person);

        if(respostaPerson.ok) {
          console.log("Pessoa cadastrada com sucesso");
          alert("Pessoa cadastrada com sucesso");
        } else  {
          console.log("Erro ao cadastrar pessoa");
          alert("Erro ao cadastrar pessoa");
        }
      } catch (error) {
        console.log(`Erro na requisição. ${error}`);
        alert('Erro inesperado');
      } finally {
        atualizaCarregando(false); //Finaliza o spinner
      }
    }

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
        onPress={() => enviarFormulario({
          nome: nome,
          sobrenome: sobrenome,
          cpf: cpf,
          telefone: telefone,
          email: email
        })}
      />

{carregando && (
        <ActivityIndicator size="large" color="#007bff" style={{ marginTop: 20 }} />
      )}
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