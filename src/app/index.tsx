import { Alert, Button, Text, View } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>EDUAPP - PLATAFORMA ESTUDIANTIL</Text>
      <Text>Selecciona una opción del menú:</Text>

      <Button
        title="Mis cursos"
        onPress={() => Alert.alert('Mis Cursos', 'Tienes 5 materias activas este quimestre')}
      />

      <Button
        title="Tareas"
        onPress={() => Alert.alert('Tareas Pendientes', 'Tienes 2 prácticas de programación por entregar')}
      />

      <Button
        title="Perfil"
        onPress={() => Alert.alert('Perfil del Estudiante', 'Estudiante: Mateo Carrión - Desarrollo de Software')}
      />
    </View>
  );
}