import { Animated, StyleSheet, Text } from 'react-native';
import View = Animated.View;
import React from 'react';

export interface DetailsProps {
  route: {
    params: {
      id:number,
      name:string,
      username:string,
      email:string,
      phone:string,
    }
  }
}

export const Details: React.FC<DetailsProps> = (props) => {
  const {id, name, username, email, phone} = props.route.params
  return (
    <View style={styles.container}>
      <Text>{id}</Text>
      <Text>{name}</Text>
      <Text>{username}</Text>
      <Text>{email}</Text>
      <Text>{phone}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:'center',
    alignItems:'center'
  }
})