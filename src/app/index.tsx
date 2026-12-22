import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Bienvenidos a mi app</Text>
      <Text style={styles.subtitulo}>Estoy aprendiendo React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 18,
    color: '#475569',
    textAlign: 'center',
  },
});