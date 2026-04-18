import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ScreenWrapper from '../components/layout/ScreenWrapper';
import { Colors, Typography, Spacing } from '../theme';

export default function SettingsScreen() {
  return (
    <ScreenWrapper scrollable padded>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>App settings will appear here</Text>
      <View style={styles.card}>
        <Text style={styles.cardText}>Theme: Dark (Orange/Black)</Text>
        <Text style={styles.cardText}>Version: 1.0.0</Text>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  title: {
    ...Typography.displayMedium,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: Spacing.base,
    marginBottom: Spacing.md,
  },
  cardText: {
    ...Typography.bodyMedium,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
});