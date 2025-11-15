import { StyleSheet, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    padding: 16,
    backgroundColor: '#18181b',
    fontFamily: 'Arial',
    color: '#fff'
  },
});
