import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Mi agenda</Text>
        <Text style={styles.subtitulo}>Mateo Carrión</Text>

        <View style={styles.boton}>
          <Button
            title="Clases"
            color="#2563eb"
            onPress={() => Alert.alert('Clases', 'Hoy tengo Programación y Base de Datos')}
          />
        </View>

        <View style={styles.boton}>
          <Button
            title="Actividades"
            color="#16a34a"
            onPress={() => Alert.alert('Actividades', 'Hacer los ejercicios de React Native')}
          />
        </View>

        <View style={styles.boton}>
          <Button
            title="Recordatorios"
            color="#ea580c"
            onPress={() => Alert.alert('Recordatorios', 'Subir la tarea a GitHub')}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#e2e8f0',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  tarjeta: {
    width: '100%',
    backgroundColor: '#ffffff',
    padding: 25,
    borderRadius: 15,
    elevation: 4,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 20,
  },
  boton: {
    marginVertical: 6,
  },
});
