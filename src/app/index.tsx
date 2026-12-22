import { View, Text, Button, Alert, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>EDUAPP</Text>
        <Text style={styles.subtitulo}>Menú principal</Text>

        <View style={styles.boton}>
          <Button
            title="Mis cursos"
            color="#2563eb"
            onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')}
          />
        </View>

        <View style={styles.boton}>
          <Button
            title="Tareas"
            color="#16a34a"
            onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')}
          />
        </View>

        <View style={styles.boton}>
          <Button
            title="Perfil"
            color="#7c3aed"
            onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')}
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