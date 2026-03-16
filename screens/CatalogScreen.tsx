import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, SafeAreaView, Platform, StatusBar, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getProducts } from '../api/client';
import { Product } from '../types/product';
import ProductCard from '../components/Product/ProductCard';
import Header from '../components/Header';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useCartStore } from '../store/useCartStore';
import { useMenuStore } from '../store/useMenuStore';

type CatalogNavigationProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;
type Props = {
  route?: {
    params?: {
      categoryId?: number;
      categoryName?: string;
    }
  }
};

export default function CatalogScreen({ route }: Props) {
  const navigation = useNavigation<CatalogNavigationProp>();
  const addItem = useCartStore((state) => state.addItem);
  const openDrawer = useMenuStore((state) => state.openDrawer);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const categoryId = route?.params?.categoryId;
  const categoryName = route?.params?.categoryName;

  useEffect(() => {
    fetchProducts();
  }, [categoryId]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getProducts({ category: categoryId });
      if (response && response.data && response.data.products) {
        setProducts(response.data.products);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Не удалось загрузить товары');
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      );
    }

    if (products.length === 0) {
      return (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>Товары не найдены</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onAddToCart={(prod) => addItem(prod)}
            onPress={(prod) => navigation.navigate('ProductDetails', { productId: prod.id })}
          />
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header 
        onSearch={(q) => console.log('Searching in catalog:', q)} 
        onFavoritesPress={() => (navigation as any).navigate('Favorites')}
        onMenuPress={openDrawer}
      />
      <View style={styles.container}>
        {categoryName && (
          <View style={styles.categoryHeader}>
            <Text style={styles.categoryTitle}>{categoryName.charAt(0).toUpperCase() + categoryName.slice(1)}</Text>
            <TouchableOpacity onPress={() => navigation.setParams({ categoryId: undefined, categoryName: undefined } as any)}>
              <Ionicons name="close-circle" size={20} color="#8e8e93" />
            </TouchableOpacity>
          </View>
        )}
        {renderContent()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f7',
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1c1c1e',
  },
  listContainer: {
    padding: 8,
    paddingBottom: 24,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 16,
    textAlign: 'center',
  },
  emptyText: {
    color: '#666',
    fontSize: 16,
    textAlign: 'center',
  },
});
