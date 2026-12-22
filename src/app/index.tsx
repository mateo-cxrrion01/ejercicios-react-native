import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>Unidad Educativa Técnico Salesiano</Text>
        <Text style={styles.subtitulo}>Bienvenidos a mi institución</Text>

        <View style={styles.boton}>
          <Button
            title="Oferta académica"
            color="#1d4ed8"
            onPress={() => Alert.alert('Oferta académica', 'Especialidad de Desarrollo de Software')}
          />
        </View>

        <View style={styles.boton}>
          <Button
            title="Horarios"
            color="#0284c7"
            onPress={() => Alert.alert('Horarios', 'Clases de 07:00 a 13:30')}
          />
        </View>

        <View style={styles.boton}>
          <Button
            title="Contacto"
            color="#0f766e"
            onPress={() => Alert.alert('Contacto', 'Teléfono: 2862213')}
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
    padding: 24,
    borderRadius: 15,
    elevation: 4,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 6,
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