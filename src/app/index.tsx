import {
  Image,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Image
        source={require('../../assets/images/food.png')}
        style={styles.foodImage}
        resizeMode="cover"
      />

      <Text style={styles.title}>Smart Food App</Text>

      <Text style={styles.subtitle}>
        Plan . Cook . Save
      </Text>

      <View style={styles.message}>
        <Text style={styles.messageText}>
          Eat Smart,
        </Text>
        <Text style={styles.messageText}>
          Live Healthy ♡
        </Text>
      </View>

      <Pressable style={styles.button}
        onPress={() => router.push('/login')}
      >
        <Text style={styles.buttonText}>
          Get Started  →
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D5F2A1',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 70,
  },
  foodImage: {
    width: '100%',
    height: 280,
    borderRadius: 8,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#245900',
    marginTop: 25,
  },
  subtitle: {
    fontSize: 21,
    color: '#172800',
    marginTop: 8,
  },
  message: {
    marginTop: 65,
    alignItems: 'center',
  },
  messageText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#173D00',
  },
  button: {
    backgroundColor: '#173D00',
    width: '90%',
    padding: 20,
    borderRadius: 50,
    alignItems: 'center',
    marginTop: 65,
  },
  buttonText: {
    color: 'white',
    fontSize: 23,
    fontWeight: 'bold',
  },
});