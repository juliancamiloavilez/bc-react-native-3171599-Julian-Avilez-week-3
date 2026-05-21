import { RouteProp, useRoute } from '@react-navigation/native';
import { StyleSheet, Text, View } from 'react-native';

import { HomeStackParamList } from '../navigation/types';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

type DetailRouteProp = RouteProp<
  HomeStackParamList,
  'HomeDetail'
>;

export default function DetailScreen() {
  const route = useRoute<DetailRouteProp>();

  const { id, name } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{name}</Text>

      <Text style={styles.text}>Arcade ID: {id}</Text>

      <Text style={styles.text}>
        Bienvenido.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.large,
  },

  title: {
    color: COLORS.text,
    fontSize: TYPOGRAPHY.title,
    fontWeight: 'bold',
    marginBottom: SPACING.medium,
  },

  text: {
    color: COLORS.gray,
    fontSize: TYPOGRAPHY.body,
    marginBottom: SPACING.small,
  },
});