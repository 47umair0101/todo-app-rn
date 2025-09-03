import { StyleSheet, Text, View } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.content}>Hello, James Bond</Text>
      <Text>Okay, now i got it!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'khaki',
  },

  content: {
    fontSize: 32,
    fontWeight: 600,
  },
});

// Flex will col direction by default
