import { Animated, StyleSheet, Text } from 'react-native';
import View = Animated.View;

export function Notification() {
  return (
    <View style={styles.container}>
      <Text>Notification</Text>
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