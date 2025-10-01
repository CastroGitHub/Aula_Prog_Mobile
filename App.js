import { useState } from "react"; //useState não é do react native, por isso importamos do próprio React
import {View, Text, TextInput, StyleSheet, Button } from "react-native";

export default function App(){

  const [peso, setPeso] = useState(''); // colocamos useState pois as variáveis necessitam de atualização
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState(null);
  const [diag, setDiag] = useState('');

  const calcularIMC = () =>{
    if(peso && altura !== ''){
      
      let imc = peso.replace(",",".") / (altura.replace(",",".") * altura.replace(",",".")); //Replace para converter , pra . (sistema americano só usa .)
      setResultado(imc.toFixed(2));

      if(imc < 18.5){
        setDiag("Magreza");
      } else if(imc >= 18.5 && imc <= 24.9){
        setDiag("Normal");
      } else if(imc >= 25 && imc <= 29.9){
        setDiag("Sobrepeso");
      } else if(imc >=  30 && imc <= 39.9){
        setDiag("Obesidade");
      } else {
        setDiag("Obesidade grave");
      }
      


    }else{
      alert("Por favor digite o peso e a altura corretamente");
    }
  }

  return(
    <View style={styles.app}>
      <Text style={styles.titulo}> calcule seu IMC </Text>

      <View>

      <TextInput 
      placeholder="Digite a altura"
      style={styles.input}
      keyboardType="numeric" //habilita o teclado numérico somente. Na web não funciona mas funciona quando rodar no cell
      value={altura}
      onChangeText={setAltura}
      />

      <TextInput 
      placeholder="Digite o Peso"
      style={styles.input}
      keyboardType="numeric" //habilita o teclado numérico somente. Na web não funciona mas funciona quando rodar no cell
      value={peso}
      onChangeText={setPeso}
      />

      </View>
      <Button title="Calcular" onPress={calcularIMC}></Button>
     
     <View style={styles.apresentar}>
      <Text style={styles.textos}>resultado: {resultado}</Text>
      <Text style={styles.textos}>diagnóstico: {diag}</Text>
     </View>

    </View>
  )
}

const styles = StyleSheet.create({
  app:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ccc"
  },

  titulo:{
    fontSize: 40,
    marginBottom: 10,
  },

  input:{
    margin: 15,
    borderWidth: 2,
    textAlign: "center",
    height: 40,
    width: 220,
    borderRadius: 20,
  },

  apresentar:{
    margin: 20,
  },

  textos:{
    fontSize: 30,
    textAlign:"center",
    marginBottom: 15,
  }
})