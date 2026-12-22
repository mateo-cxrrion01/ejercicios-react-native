import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <View style={styles.tarjeta}>
        <Text style={styles.titulo}>MI PERFIL</Text>
        <Text style={styles.dato}>Nombre: Ana Pérez</Text>
        <Text style={styles.dato}>Curso: Segundo BGU</Text>
        <Text style={styles.dato}>Especialidad: Desarrollo de Software</Text>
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
    color: '#0f172a',
    marginBottom: 15,
    textAlign: 'center',
  },
  dato: {
    fontSize: 16,
    color: '#334155',
    marginBottom: 8,
  },
});