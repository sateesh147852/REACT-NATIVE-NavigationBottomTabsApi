import { JSX, useCallback } from 'react';
import NavigationViewModel from '../viewmodel/NavigationViewModel.ts';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Details } from './Details.tsx';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

export function AppNavigator(): JSX.Element {
  const { loading, error, tabs } = NavigationViewModel();

  const MainTabs = useCallback(() => {
    if (!tabs || tabs.length === 0) {
      return null;
    }
    return (
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        {tabs.map(tab => (
          <Tab.Screen
            key={tab.title}
            name={tab.title}
            component={tab.component}
            options={{
              title: tab.title,
            }}
          />
        ))}
      </Tab.Navigator>
    );
  }, [tabs]);

  if (loading) {
    return (
      <View style={styles.progressBar}>
        <ActivityIndicator size={'large'} color={'#d33939'} />
      </View>
    );
  }

  if (error || !tabs || tabs?.length === 0) {
    return (
      <View style={styles.progressBar}>
        <Text>{error || 'Something Went wrong'}</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Details" component={Details} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  progressBar: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
