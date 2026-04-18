import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { Colors, Spacing } from '../../theme';

export default function MenuButton() {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  return (
    <TouchableOpacity
      onPress={() => navigation.openDrawer()}
      style={styles.button}
    >
      <Text style={styles.icon}>☰</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  icon: {
    fontSize: 24,
    color: Colors.textPrimary,
  },
});
