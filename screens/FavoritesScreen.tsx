import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  SafeAreaView, 
  StatusBar, 
  Platform,
  TouchableOpacity
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFavoritesStore } from '../store/useFavoritesStore';
import { useCartStore } from '../store/useCartStore';
import ProductCard from '../components/Product/ProductCard';
import Header from '../components/Header';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type FavoritesNavigationProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;

export default function FavoritesScreen() {
  const { items } = useFavoritesStore();
  const { addItem } = useCartStore();
  const navigation = useNavigation<FavoritesNavigationProp>();

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <Header onSearch={(q) => console.log('Search:', q)} />
        <View style={styles.emptyContainer}>
          <Ionicons name="heart-outline" size={80} color="#E5E5EA" />
          <Text style={styles.emptyTitle}>Список пуст</Text>
          <Text style={styles.emptySubtitle}>Добавляйте товары в избранное, чтобы не потерять их</Text>
          <TouchableOpacity 
            style={styles.shopBtn} 
            onPress={() => navigation.navigate('Catalog' as any)}
          >
            <Text style={styles.shopBtnText}>К покупкам</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <Header onSearch={(q) => console.log('Search:', q)} />
      
      <View style={styles.headerRow}>
        <Text style={styles.title}>Избранное</Text>
        <Text style={styles.count}>{items.length} товаров</Text>
      </View>

      <FlatList
        data={items}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardContainer}>
            <ProductCard 
              product={item} 
              onPress={() => navigation.navigate('ProductDetails', { productId: item.id })}
              onAddToCart={() => addItem(item)}
            />
          </View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginVertical: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  count: {
    fontSize: 14,
    color: '#8e8e93',
  },
  listContent: {
    paddingHorizontal: 8,
    paddingBottom: 20,
  },
  cardContainer: {
    flex: 0.5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1c1c1e',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#8e8e93',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
  },
  shopBtn: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 10,
  },
  shopBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
