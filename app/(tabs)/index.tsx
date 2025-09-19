import React, { useState } from 'react';
import { StyleSheet, Modal, TouchableOpacity, Switch, Animated, ScrollView } from 'react-native';
import { Text, View } from '@/components/Themed';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const [soundSettingsVisible, setSoundSettingsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [notificationSounds, setNotificationSounds] = useState(true);
  const [systemSounds, setSystemSounds] = useState(true);
  const [alertSounds, setAlertSounds] = useState(true);
  const [waterflowSounds, setWaterflowSounds] = useState(true);
  
  // Animation values
  const overlayOpacity = new Animated.Value(0);
  
  // Animation values
  const overlayOpacity = new Animated.Value(0);
  
  // Show/hide functions for modals
  const showModal = (setVisible: (value: boolean) => void) => {
    setVisible(true);
    Animated.timing(overlayOpacity, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const hideModal = (setVisible: (value: boolean) => void) => {
    Animated.timing(overlayOpacity, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setVisible(false);
    });
  };

  // Modal control functions
  const showSoundSettings = () => showModal(setSoundSettingsVisible);
  const hideSoundSettings = () => hideModal(setSoundSettingsVisible);
  
  const showSettings = () => showModal(setSettingsVisible);
  const hideSettings = () => hideModal(setSettingsVisible);
  
  const showWifiSettings = () => showModal(setWifiSettingsVisible);
  const hideWifiSettings = () => hideModal(setWifiSettingsVisible);

  const loadSoundSettings = async () => {
    setIsLoading(true);
    try {
      // Here you would typically load from AsyncStorage
      // For now, we'll use default values
      setNotificationSounds(true);
      setSystemSounds(true);
      setAlertSounds(true);
      setWaterflowSounds(true);
    } catch (error) {
      console.error('Error loading sound settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSettingChange = async (setting: string, value: boolean) => {
    setIsLoading(true);
    try {
      switch (setting) {
        case 'notification':
          setNotificationSounds(value);
          break;
        case 'system':
          setSystemSounds(value);
          break;
        case 'alert':
          setAlertSounds(value);
          break;
        case 'waterflow':
          setWaterflowSounds(value);
          break;
      }
      // Here you would typically save to AsyncStorage
    } catch (error) {
      console.error('Error saving sound setting:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.mainContent}>
        <View style={styles.header}>
          <Text style={styles.title}>AgriFlow Control</Text>
          <Text style={styles.subtitle}>Irrigation Management System</Text>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={showSettings}
            activeOpacity={0.7}
          >
            <Ionicons name="settings-outline" size={24} color="#fff" />
            <Text style={styles.buttonText}>Settings</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={showWifiSettings}
            activeOpacity={0.7}
          >
            <Ionicons name="wifi-outline" size={24} color="#fff" />
            <Text style={styles.buttonText}>WiFi</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={showSoundSettings}
            activeOpacity={0.7}
          >
            <Ionicons name="volume-high-outline" size={24} color="#fff" />
            <Text style={styles.buttonText}>Sounds</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.statusTitle}>System Status</Text>
          <View style={styles.statusRow}>
            <Ionicons name="water-outline" size={20} color="#4CAF50" />
            <Text style={styles.statusText}>System Active</Text>
          </View>
          <View style={styles.statusRow}>
            <Ionicons name="wifi-outline" size={20} color="#4CAF50" />
            <Text style={styles.statusText}>Connected</Text>
          </View>
        </View>
      </ScrollView>

      {/* Settings Modal */}
      <Modal
        visible={settingsVisible}
        transparent={true}
        animationType="none"
        onRequestClose={hideSettings}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={hideSettings}
        >
          <Animated.View 
            style={[
              styles.modalContent,
              { opacity: overlayOpacity }
            ]}
          >
            <TouchableOpacity 
              activeOpacity={1} 
              onPress={e => e.stopPropagation()}
            >
              <View style={styles.modalContainer}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Settings</Text>
                  <TouchableOpacity onPress={hideSettings}>
                    <Ionicons name="close-outline" size={24} color="#666" />
                  </TouchableOpacity>
                </View>

                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Ionicons name="moon-outline" size={24} color="#2196F3" />
                    <Text style={styles.settingLabel}>Dark Mode</Text>
                  </View>
                  <Switch
                    value={darkMode}
                    onValueChange={setDarkMode}
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={darkMode ? '#2196F3' : '#f4f3f4'}
                  />
                </View>

                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Ionicons name="refresh-outline" size={24} color="#2196F3" />
                    <Text style={styles.settingLabel}>Auto Update</Text>
                  </View>
                  <Switch
                    value={autoUpdate}
                    onValueChange={setAutoUpdate}
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={autoUpdate ? '#2196F3' : '#f4f3f4'}
                  />
                </View>
              </View>
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Modal>

      {/* WiFi Settings Modal */}
      <Modal
        visible={wifiSettingsVisible}
        transparent={true}
        animationType="none"
        onRequestClose={hideWifiSettings}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={hideWifiSettings}
        >
          <Animated.View 
            style={[
              styles.modalContent,
              { opacity: overlayOpacity }
            ]}
          >
            <TouchableOpacity 
              activeOpacity={1} 
              onPress={e => e.stopPropagation()}
            >
              <View style={styles.modalContainer}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>WiFi Settings</Text>
                  <TouchableOpacity onPress={hideWifiSettings}>
                    <Ionicons name="close-outline" size={24} color="#666" />
                  </TouchableOpacity>
                </View>

                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Ionicons name="wifi-outline" size={24} color="#2196F3" />
                    <Text style={styles.settingLabel}>WiFi</Text>
                  </View>
                  <Switch
                    value={wifiEnabled}
                    onValueChange={setWifiEnabled}
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={wifiEnabled ? '#2196F3' : '#f4f3f4'}
                  />
                </View>

                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Ionicons name="repeat-outline" size={24} color="#2196F3" />
                    <Text style={styles.settingLabel}>Auto-Connect</Text>
                  </View>
                  <Switch
                    value={autoConnect}
                    onValueChange={setAutoConnect}
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={autoConnect ? '#2196F3' : '#f4f3f4'}
                  />
                </View>
              </View>
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Modal>

      {/* Sound Settings Modal */}
      <Modal
        visible={soundSettingsVisible}
        transparent={true}
        animationType="none"
        onRequestClose={hideSoundSettings}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={hideSoundSettings}
        >
          <Animated.View 
            style={[
              styles.modalContent,
              { opacity: overlayOpacity }
            ]}
          >
            <TouchableOpacity 
              activeOpacity={1} 
              onPress={e => e.stopPropagation()}
            >
              <View style={styles.modalContainer}
                <View style={styles.soundSettingsHeader}>
                  <Text style={styles.soundSettingsTitle}>Sound Settings</Text>
                  <TouchableOpacity onPress={hideSoundSettings}>
                    <Ionicons name="close-outline" size={24} color="#666" />
                  </TouchableOpacity>
                </View>

                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Ionicons name="notifications-outline" size={24} color="#2196F3" />
                    <Text style={styles.settingLabel}>Notification Sounds</Text>
                  </View>
                  <Switch
                    disabled={isLoading}
                    value={notificationSounds}
                    onValueChange={value => handleSettingChange('notification', value)}
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={notificationSounds ? '#2196F3' : '#f4f3f4'}
                  />
                </View>

                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Ionicons name="alert-circle-outline" size={24} color="#2196F3" />
                    <Text style={styles.settingLabel}>Alert Sounds</Text>
                  </View>
                  <Switch
                    disabled={isLoading}
                    value={alertSounds}
                    onValueChange={value => handleSettingChange('alert', value)}
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={alertSounds ? '#2196F3' : '#f4f3f4'}
                  />
                </View>

                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Ionicons name="water-outline" size={24} color="#2196F3" />
                    <Text style={styles.settingLabel}>Water Flow Sounds</Text>
                  </View>
                  <Switch
                    disabled={isLoading}
                    value={waterflowSounds}
                    onValueChange={value => handleSettingChange('waterflow', value)}
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={waterflowSounds ? '#2196F3' : '#f4f3f4'}
                  />
                </View>

                <View style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Ionicons name="apps-outline" size={24} color="#2196F3" />
                    <Text style={styles.settingLabel}>System UI Sounds</Text>
                  </View>
                  <Switch
                    disabled={isLoading}
                    value={systemSounds}
                    onValueChange={value => handleSettingChange('system', value)}
                    trackColor={{ false: '#767577', true: '#81b0ff' }}
                    thumbColor={systemSounds ? '#2196F3' : '#f4f3f4'}
                  />
                </View>
              </View>
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  mainContent: {
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: 320,
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: '#fff',
    marginTop: 20,
  },
  actionButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: '30%',
  },
  buttonText: {
    color: '#fff',
    marginTop: 5,
    fontSize: 12,
  },
  statusCard: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusText: {
    marginLeft: 10,
    color: '#666',
    fontSize: 16,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  soundSettingsContainer: {
    width: 320,
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  soundSettingsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  soundSettingsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  soundSettingsContainer: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  soundSettingsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  soundSettingsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
});
