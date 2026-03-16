import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Text, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Header from '../components/Header';
import Banner from '../components/Banner';
import ProductCard from '../components/Product/ProductCard';
import { getProducts } from '../api/client';
import { Product } from '../types/product';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useCartStore } from '../store/useCartStore';
import { useMenuStore } from '../store/useMenuStore';

type HomeNavigationProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavigationProp>();
  const addItem = useCartStore((state) => state.addItem);
  const openDrawer = useMenuStore((state) => state.openDrawer);
  const [categories, setCategories] = useState<{ [key: string]: Product[] }>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      setLoading(true);
      const response = await getProducts({ page: 1 });
      if (response && response.data && response.data.products) {
        const products: Product[] = response.data.products;
        
        // Group products by the "Категория" attribute
        const grouped = products.reduce((acc: { [key: string]: Product[] }, product) => {
          const categoryAttr = product.attributes.find(attr => attr.name === 'Категория');
          const categoryName = categoryAttr ? categoryAttr.value : 'Разное';
          
          if (!acc[categoryName]) {
            acc[categoryName] = [];
          }
          acc[categoryName].push(product);
          return acc;
        }, {});

        setCategories(grouped);
      }
    } catch (err) {
      console.error('Error fetching home data:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header 
        onSearch={(q) => console.log('Searching:', q)} 
        onFavoritesPress={() => navigation.navigate('Favorites')}
        onMenuPress={openDrawer}
      />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Banner onPress={() => console.log('Banner pressed')} />
        
        {loading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loaderText}>Загружаем категории...</Text>
          </View>
        ) : (
          Object.keys(categories).map(categoryName => (
            <View key={categoryName} style={styles.section}>
              <Text style={styles.sectionTitle}>{categoryName.charAt(0).toUpperCase() + categoryName.slice(1)}</Text>
              <View style={styles.productsGrid}>
                {categories[categoryName].map(product => (
                  <View key={product.id} style={styles.productWrapper}>
                    <ProductCard 
                      product={product} 
                      onPress={() => navigation.navigate('ProductDetails', { productId: product.id })}
                      onAddToCart={() => addItem(product)}
                    />
                  </View>
                ))}
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  loaderContainer: {
    padding: 40,
    alignItems: 'center',
  },
  loaderText: {
    marginTop: 12,
    color: '#666',
    fontSize: 14,
  },
  loader: {
    marginTop: 20,
  },
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 20,
  },
  productWrapper: {
    width: '50%', // Exactly half width, padding handles spacing inside card
  },
});

