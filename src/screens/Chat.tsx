import { Animated, StyleSheet, Text } from 'react-native';
import View = Animated.View;

export function Chat() {
  return (
    <View style={styles.container}>
      <Text>Chat</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  }
})