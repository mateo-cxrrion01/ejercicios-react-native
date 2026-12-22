import { Alert, Button, Text, View } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Técnico Salesiano</Text>
      <Text>Bienvenidos a mi institución</Text>
      <Button
        title="Oferta académica"
        onPress={() => Alert.alert('Oferta académica', 'Especialidad de Desarrollo de Software')}
      />
      <Button
        title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Clases de 07:00 a 13:30')}
      />
      <Button
        title="Contacto"
        onPress={() => Alert.alert('Contacto', 'Teléfono: 2862213')}
      />
    </View>
  );
}