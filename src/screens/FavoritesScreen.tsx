import { StyleSheet, Text, View } from 'react-native';

import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

export default function FavoritesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Juegos Favoritos</Text>

      <Text style={styles.item}>🎮 Neo Arcade</Text>

      <Text style={styles.item}>👾 Retro Blast</Text>

      <Text style={styles.item}>🏎️ Galaxy Racer</Text>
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
    marginBottom: SPACING.large,
  },

  item: {
    color: COLORS.gray,
    fontSize: TYPOGRAPHY.subtitle,
    marginBottom: SPACING.medium,
  },
});