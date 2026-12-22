import { Alert, Button, Text, View } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Presiona el botón para recibir un saludo</Text>
      <Button
        title="PRESIONA AQUÍ"
        onPress={() => Alert.alert('¡Saludos!', 'Este es mi tercer ejercicio en React Native')}
      />
    </View>
  );
}