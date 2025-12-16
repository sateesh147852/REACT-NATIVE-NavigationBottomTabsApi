import {
  View,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import { User } from '../repository/HomeRepository.ts';
import HomeViewModel from '../viewmodel/HomeViewModel.ts';
import { useNavigation } from '@react-navigation/core';

export function Home() {
  const { loading, error, users } = HomeViewModel();
  const navigation = useNavigation();

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Fetching Users...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  if (!users || users.length === 0) {
    return (
      <View style={styles.container}>
        <Text>No users found</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: User }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => {
        navigation.navigate('Details', {
          id:item.id,
          name:item.name,
          username:item.username,
          email:item.email,
          phone:item.phone,
        });
      }}
    >
      <Text>{item.id}</Text>
      <Text>{item.name}</Text>
      <Text>{item.username}</Text>
      <Text>{item.email}</Text>
      <Text>{item.phone}</Text>
      <Text>{item.website}</Text>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={users}
      renderItem={renderItem}
      keyExtractor={item => item.id.toString()}
      style={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    flex: 1,
    marginTop: 12,
    backgroundColor: '#efe8e8',
  },
  item: {
    padding: 16,
    borderRadius: 8,
    marginHorizontal: 12,
    backgroundColor: '#fff',
    marginVertical: 4,
    elevation: 3,
  },
  errorText: {
    color: 'red',
  },
});
