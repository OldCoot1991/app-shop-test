import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView, 
  Platform, 
  StatusBar as RNStatusBar,
  TextInput
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface HeaderProps {
  onSearch?: (query: string) => void;
  onMessagePress?: () => void;
  onFavoritesPress?: () => void;
  onMenuPress?: () => void;
  hasNotifications?: boolean;
}

export default function Header({ 
  onSearch, 
  onMessagePress, 
  onFavoritesPress, 
  onMenuPress,
  hasNotifications = true 
}: HeaderProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Burger Menu */}
        <TouchableOpacity style={styles.iconButton} onPress={onMenuPress}>
          <Ionicons name="menu-outline" size={28} color="#1a1a1a" />
        </TouchableOpacity>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color="#8e8e93" style={styles.searchIcon} />
          <TextInput
            placeholder="Поиск сувениров..."
            style={styles.searchInput}
            placeholderTextColor="#8e8e93"
            onChangeText={onSearch}
          />
        </View>

        {/* Icons Right */}
        <View style={styles.rightIcons}>
          <TouchableOpacity style={styles.iconButton} onPress={onFavoritesPress}>
            <Ionicons name="heart-outline" size={26} color="#1a1a1a" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton} onPress={onMessagePress}>
            <Ionicons name="chatbubble-ellipses-outline" size={26} color="#1a1a1a" />
            {hasNotifications && <View style={styles.dot} />}
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#ffffff',
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f7',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f7',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1a1a1a',
    height: '100%',
  },
  dot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#ff3b30',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
});
