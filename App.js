import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TextInput, Button } from 'react-native-paper';

export default function App() {
  const [numeroDisplay,setNumeroDisplay] = useState("0");
  const [resultado,setResultado] = useState(0)
  const [lastOperation, setLastOperation] = useState("")
  const [placeholder,setPlaceholder] = useState(false)
  const [historico,setHistorico] = useState("")
  const [limparHistorico,setLimparHistorico] = useState(false)
  useEffect(()=>{
    setPlaceholder(true)
    setNumeroDisplay(String(resultado))
  },[resultado])

  useEffect(()=>{
    if(lastOperation != "") {
      setHistorico(resultado+lastOperation)
    }
  })

  return (
    <View style={styles.container}>
      <Text>{historico}</Text>
      <TextInput textColor={"#000000"}
        value={numeroDisplay} 
        disabled={true} 
        onChangeText={numeroDisplay => setNumeroDisplay(numeroDisplay)}
        style={{width: '90%', marginBottom: 20}}
      />

      <View style={styles.grid}>
    
        <View style={styles.row}>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (numeroDisplay == "0" || placeholder) {setNumeroDisplay("7"); setPlaceholder(false); if(limparHistorico) {setLimparHistorico(false);setHistorico("");};} else setNumeroDisplay(numeroDisplay + "7")}}>7</Button>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (numeroDisplay == "0" || placeholder) {setNumeroDisplay("8"); setPlaceholder(false); if(limparHistorico) {setLimparHistorico(false);setHistorico("");}; } else setNumeroDisplay(numeroDisplay + "8")}}>8</Button>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (numeroDisplay == "0" || placeholder) {setNumeroDisplay("9"); setPlaceholder(false); if(limparHistorico) {setLimparHistorico(false);setHistorico("");};} else setNumeroDisplay(numeroDisplay + "9")}}>9</Button>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (placeholder == false) calcularUltima(); 
            setLimparHistorico(false)
            setLastOperation("/")
          }}>/</Button>
        </View>


        <View style={styles.row}>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (numeroDisplay == "0" || placeholder) {setNumeroDisplay("4"); setPlaceholder(false); if(limparHistorico) {setLimparHistorico(false);setHistorico("");};} else setNumeroDisplay(numeroDisplay + "4")}}>4</Button>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (numeroDisplay == "0" || placeholder) {setNumeroDisplay("5"); setPlaceholder(false); if(limparHistorico) {setLimparHistorico(false);setHistorico("");};}else  setNumeroDisplay(numeroDisplay + "5")}}>5</Button>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (numeroDisplay == "0" || placeholder) {setNumeroDisplay("6"); setPlaceholder(false); if(limparHistorico) {setLimparHistorico(false);setHistorico("");};}else setNumeroDisplay(numeroDisplay + "6")}}>6</Button>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (placeholder == false) calcularUltima(); 
            setLimparHistorico(false)
            setLastOperation("*")
          }}>*</Button>
        </View>

        <View style={styles.row}>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (numeroDisplay == "0" || placeholder) {setNumeroDisplay("1"); setPlaceholder(false); if(limparHistorico) {setLimparHistorico(false);setHistorico("");};} else setNumeroDisplay(numeroDisplay + "1")}}>1</Button>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (numeroDisplay == "0" || placeholder) {setNumeroDisplay("2"); setPlaceholder(false); if(limparHistorico) {setLimparHistorico(false);setHistorico("");};} else setNumeroDisplay(numeroDisplay + "2")}}>2</Button>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (numeroDisplay == "0" || placeholder) {setNumeroDisplay("3"); setPlaceholder(false); if(limparHistorico) {setLimparHistorico(false);setHistorico("");};} else setNumeroDisplay(numeroDisplay + "3")}}>3</Button>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (placeholder == false) calcularUltima(); 
            setLimparHistorico(false)
            setLastOperation("-")
          }}>-</Button>
        </View>

        <View style={styles.row}>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (numeroDisplay == "0" || placeholder) {setNumeroDisplay("0"); setPlaceholder(false)} else setNumeroDisplay(numeroDisplay + "0")}}>0</Button>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (numeroDisplay.length == 1 || placeholder){setNumeroDisplay("0"); setPlaceholder(false)} else setNumeroDisplay(numeroDisplay.slice(0,-1))}}>D</Button>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            setNumeroDisplay("0")
            setLastOperation("")
            setHistorico("")
            setResultado(0)}}>R</Button>
          <Button style={styles.btn} mode='contained' onPress={()=> {
            if (placeholder == false) calcularUltima(); 
            setLimparHistorico(false)
            setLastOperation("+")
          }}>+</Button>
        </View>

        {/* Linha 5 */}
        <View style={styles.row}>
          <Button style={[styles.btn, {flex: 1}]} mode='contained' onPress={()=> {
            if(!limparHistorico) {
              setHistorico(historico+Number(numeroDisplay)+"=")
            }
            setLimparHistorico(true)
            calcularUltima()
            setLastOperation("")
          }}>=</Button>
          <Button style={[styles.btn, {flex: 1}]} mode='contained' onPress={()=> {
            if (!numeroDisplay.includes(".")) setNumeroDisplay(numeroDisplay+".");
          }}>.</Button>
        </View>
      </View>
    </View>
  );

  function calcularUltima() {
    const numero = Number(numeroDisplay)
    if (lastOperation == "+") {
      setResultado(resultado + numero)
    } else if (lastOperation == "-") {
      setResultado(resultado - numero)
    } else if (lastOperation == "*") {
      setResultado(resultado * numero)
    } else if (lastOperation == "/") {
      if (numero == 0) {
        setNumeroDisplay("ERRO NÃO É POSSIVEL DIVIDIR 0")
      }
      setResultado(resultado / numero)
    } else {
      setResultado(numero)
    }
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  grid: {
    width: '90%',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  btn: {
  flex: 1,
  marginHorizontal: 5,
  aspectRatio: 1, // deixa quadrado
  height: 100,
  width: 100,
  justifyContent: 'center',
}
});