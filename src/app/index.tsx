import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.texto}>Presiona el botón para recibir un saludo</Text>
      <View style={styles.boton}>
        <Button
          title="PRESIONA AQUÍ"
          color="#2563eb"
          onPress={() => Alert.alert('¡Saludos!', 'Este es mi tercer ejercicio en React Native')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  texto: {
    fontSize: 18,
    color: '#1e293b',
    marginBottom: 20,
    textAlign: 'center',
  },
  boton: {
    width: '80%',
  },
});