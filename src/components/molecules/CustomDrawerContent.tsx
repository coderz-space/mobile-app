import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Share,
  Alert,
} from 'react-native';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '../../theme';
import { useAuthStore } from '../../store/authStore';
import { getInitials } from '../../utils/formatters';

// Replace with your actual links and email
const APK_LINK = 'https://drive.google.com/your-apk-link';
const GITHUB_LINK = 'https://github.com/your-repo';
const SUPPORT_EMAIL = 'support@coderz.space';

export default function CustomDrawerContent(props: any) {
  const { session, logout } = useAuthStore();

  const handleSuggestions = () => {
    const subject = 'Suggestion for Coderz Space';
    const body = 'Please describe your suggestion here...';
    const url = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    Linking.openURL(url).catch(() => Alert.alert('Error', 'No email app configured'));
  };

  const handleReportBug = () => {
    const subject = 'Bug Report: Coderz Space';
    const body = 'Please describe the issue in detail...';
    const url = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    Linking.openURL(url).catch(() => Alert.alert('Error', 'No email app configured'));
  };

  const handleShareApp = async () => {
    try {
      await Share.share({
        message: `Check out Coderz Space! A coding bootcamp app to improve your skills. Download APK: ${APK_LINK}`,
        title: 'Share Coderz Space',
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleSourceCode = () => {
    Linking.openURL(GITHUB_LINK).catch(() => Alert.alert('Error', 'Could not open link'));
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
          },
        },
      ],
      { cancelable: true }
    );
  };

  const user = session?.user;
  const initials = user ? getInitials(user.name) : '??';
  const role = session?.orgRole || 'User';

  return (
    <SafeAreaView style={styles.container}>
      <DrawerContentScrollView {...props} contentContainerStyle={styles.scrollView}>
        {/* Profile Header */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <Text style={styles.userName}>{user?.name || 'User'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'email@example.com'}</Text>
          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>{role.toUpperCase()}</Text>
          </View>
        </View>

        {/* Drawer Items (from navigation) */}
        <View style={styles.drawerItems}>
          <DrawerItemList {...props} />
        </View>

        {/* Custom Action Items */}
        <View style={styles.customSection}>
          <TouchableOpacity style={styles.menuItem} onPress={handleSuggestions}>
            <Text style={styles.menuIcon}>💡</Text>
            <Text style={styles.menuText}>Suggestions</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={handleReportBug}>
            <Text style={styles.menuIcon}>🐞</Text>
            <Text style={styles.menuText}>Report Bug</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={handleShareApp}>
            <Text style={styles.menuIcon}>📤</Text>
            <Text style={styles.menuText}>Share App</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={handleSourceCode}>
            <Text style={styles.menuIcon}>💻</Text>
            <Text style={styles.menuText}>Source Code</Text>
          </TouchableOpacity>
        </View>
      </DrawerContentScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutItem} onPress={handleLogout}>
          <Text style={styles.menuIcon}>🚪</Text>
          <Text style={[styles.menuText, styles.logoutText]}>Logout</Text>
        </TouchableOpacity>
        <Text style={styles.version}>v1.0.0</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flexGrow: 1,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primaryMuted,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  avatarText: {
    ...Typography.headingMedium,
    color: Colors.primary,
    fontWeight: '800',
  },
  userName: {
    ...Typography.headingSmall,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  userEmail: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  roleBadge: {
    backgroundColor: Colors.primaryMuted,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.lg,
  },
  roleText: {
    ...Typography.labelSmall,
    color: Colors.primary,
    fontWeight: '600',
  },
  drawerItems: {
    flex: 1,
  },
  customSection: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.base,
  },
  menuIcon: {
    fontSize: 20,
    width: 32,
    textAlign: 'center',
    marginRight: Spacing.sm,
  },
  menuText: {
    ...Typography.bodyMedium,
    color: Colors.textPrimary,
  },
  footer: {
    padding: Spacing.base,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  logoutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  logoutText: {
    color: Colors.error,
  },
  version: {
    ...Typography.caption,
    color: Colors.textDisabled,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
});