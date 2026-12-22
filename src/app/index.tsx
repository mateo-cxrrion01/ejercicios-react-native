import { Alert, Button, Text, View } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Mateo Carrión</Text>
      <Button
        title="Clases"
        onPress={() => Alert.alert('Clases', 'Hoy tengo Programación y Base de Datos')}
      />
      <Button
        title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Hacer los ejercicios de React Native')}
      />
      <Button
        title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'Subir la tarea a GitHub')}
      />
    </View>
  );
}