import React from 'react';
import { StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { Text, View } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const router = useRouter();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [autoScheduleEnabled, setAutoScheduleEnabled] = React.useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      
      <View style={styles.settingItem}>
        <Text style={styles.settingLabel}>Push Notifications</Text>
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={notificationsEnabled ? '#2196F3' : '#f4f3f4'}
        />
      </View>

      <View style={styles.settingItem}>
        <Text style={styles.settingLabel}>Auto Schedule</Text>
        <Switch
          value={autoScheduleEnabled}
          onValueChange={setAutoScheduleEnabled}
          trackColor={{ false: '#767577', true: '#81b0ff' }}
          thumbColor={autoScheduleEnabled ? '#2196F3' : '#f4f3f4'}
        />
      </View>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => router.push('../sounds')}
      >
        <View style={styles.menuItemContent}>
          <Ionicons name="volume-medium-outline" size={24} color="#2196F3" />
          <Text style={styles.menuItemText}>Sound Settings</Text>
        </View>
        <Ionicons name="chevron-forward-outline" size={24} color="#999" />
      </TouchableOpacity>

      <Text style={styles.version}>Version 1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2196F3',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 10,
  },
  version: {
    textAlign: 'center',
    color: '#666',
    marginTop: 'auto',
    paddingBottom: 20,
  },
});