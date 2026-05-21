import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import { arcadeMachines } from '../data/mockData';
import { HomeStackParamList } from '../navigation/types';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

type NavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'HomeList'
>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>
      <FlatList
        data={arcadeMachines}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              navigation.navigate('HomeDetail', {
                id: item.id,
                name: item.name,
              })
            }
          >
            <Text style={styles.title}>{item.name}</Text>

            <Text style={styles.text}>Game: {item.game}</Text>

            <Text style={styles.text}>
              Tokens: {item.tokensRequired}
            </Text>

            <Text style={styles.text}>
              Status: {item.status}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.medium,
  },

  card: {
    backgroundColor: COLORS.card,
    padding: SPACING.medium,
    borderRadius: 12,
    marginBottom: SPACING.medium,
  },

  title: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.subtitle,
    fontWeight: 'bold',
    marginBottom: SPACING.small,
  },

  text: {
    color: COLORS.gray,
    fontSize: TYPOGRAPHY.body,
  },
});