import React, { useEffect, useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  TouchableOpacity, 
  ActivityIndicator, 
  Dimensions,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../navigation/AppNavigator';
import { getProductById } from '../api/client';
import { Product } from '../types/product';
import { useCartStore } from '../store/useCartStore';
import { useFavoritesStore } from '../store/useFavoritesStore';

const { width } = Dimensions.get('window');
const BASE_URL = 'https://market.eco07.ru';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetails'>;

export default function ProductDetailsScreen({ route, navigation }: Props) {
  const { productId } = route.params;
  const addItem = useCartStore((state) => state.addItem);
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const favorite = isFavorite(productId);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    fetchProductDetails();
  }, [productId]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const response = await getProductById(productId);
      if (response && response.data && response.data.product) {
        setProduct(response.data.product);
      }
    } catch (err) {
      console.error('Error fetching product details:', err);
    } finally {
      setLoading(false);
    }
  };

  const scrollToImage = (index: number) => {
    scrollViewRef.current?.scrollTo({ x: index * width, animated: true });
    setActiveImageIndex(index);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Загрузка деталей...</Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={64} color="#FF3B30" />
        <Text style={styles.errorText}>Товар не найден</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Вернуться назад</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Image Gallery */}
        <View style={styles.imageGalleryWrapper}>
          <View style={styles.imageContainer}>
            <ScrollView 
              ref={scrollViewRef}
              horizontal 
              pagingEnabled 
              showsHorizontalScrollIndicator={false}
              scrollEventThrottle={16}
              onScroll={(e) => {
                const contentOffset = e.nativeEvent.contentOffset.x;
                const index = Math.round(contentOffset / width);
                if (index !== activeImageIndex) {
                  setActiveImageIndex(index);
                }
              }}
            >
              {product.images.map((img, index) => (
                <Image 
                  key={index}
                  source={{ uri: `${BASE_URL}${img.fullUrl}` }} 
                  style={styles.mainImage}
                  resizeMode="cover"
                />
              ))}
            </ScrollView>
            
            {/* Pagination Dots */}
            {product.images.length > 1 && (
              <View style={styles.pagination}>
                {product.images.map((_, index) => (
                  <View 
                    key={index} 
                    style={[
                      styles.dot, 
                      activeImageIndex === index && styles.activeDot
                    ]} 
                  />
                ))}
              </View>
            )}
            
            {/* Favorite Toggle Button */}
            <TouchableOpacity 
              style={styles.favoriteDetailsButton} 
              onPress={() => product && toggleFavorite(product)}
            >
              <Ionicons 
                name={favorite ? "heart" : "heart-outline"} 
                size={28} 
                color={favorite ? "#FF3B30" : "#1a1a1a"} 
              />
            </TouchableOpacity>
          </View>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false} 
              contentContainerStyle={styles.thumbnailList}
              style={styles.thumbnailScroll}
            >
              {product.images.map((img, index) => (
                <TouchableOpacity 
                  key={index} 
                  onPress={() => scrollToImage(index)}
                  style={[
                    styles.thumbnailWrapper,
                    activeImageIndex === index && styles.activeThumbnail
                  ]}
                >
                  <Image 
                    source={{ uri: `${BASE_URL}${img.miniatureUrl || img.fullUrl}` }} 
                    style={styles.thumbnailImage}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Product Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.brand}>ECO MARKET</Text>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>{product.salePrice.toLocaleString('ru-RU')} ₽</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.sectionTitle}>Описание</Text>
          <Text style={styles.description}>
            {product.description || 'Элегантный сувенир из нашей коллекции, выполненный с вниманием к деталям. Идеально подходит в качестве подарка или для личного использования.'}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Характеристики</Text>
          <View style={styles.attributesContainer}>
            {product.attributes.map((attr, index) => (
              <View key={index} style={styles.attributeRow}>
                <Text style={styles.attributeName}>{attr.name}</Text>
                <Text style={styles.attributeValue}>{attr.value}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Footer Action */}
      <View style={styles.footer}>
        <View style={styles.footerInner}>
          <View style={styles.priceColumn}>
            <Text style={styles.footerPriceLabel}>Итого</Text>
            <Text style={styles.footerPrice}>{product.salePrice.toLocaleString('ru-RU')} ₽</Text>
          </View>
          <TouchableOpacity 
            style={styles.addToCartButton}
            onPress={() => addItem(product)}
          >
            <Ionicons name="cart-outline" size={24} color="#FFF" />
            <Text style={styles.addToCartText}>В корзину</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollContent: {
    paddingBottom: 100,
  },
  imageGalleryWrapper: {
    backgroundColor: '#F8F9FA',
    paddingBottom: 15,
  },
  imageContainer: {
    width: width,
    height: width,
    backgroundColor: '#F2F2F7',
    position: 'relative',
  },
  mainImage: {
    width: width,
    height: width,
  },
  thumbnailScroll: {
    marginTop: 12,
  },
  thumbnailList: {
    paddingHorizontal: 16,
    gap: 10,
  },
  thumbnailWrapper: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  activeThumbnail: {
    borderColor: '#007AFF',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  pagination: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#FFF',
    width: 20,
  },
  infoContainer: {
    padding: 20,
  },
  brand: {
    fontSize: 12,
    fontWeight: '700',
    color: '#007AFF',
    letterSpacing: 1,
    marginBottom: 8,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginBottom: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5EA',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#48484a',
  },
  attributesContainer: {
    marginTop: 4,
  },
  attributeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  attributeName: {
    fontSize: 15,
    color: '#8e8e93',
  },
  attributeValue: {
    fontSize: 15,
    color: '#1c1c1e',
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 34, // Safe area for iPhone
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 10,
  },
  footerInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceColumn: {
    flex: 1,
  },
  footerPriceLabel: {
    fontSize: 12,
    color: '#8e8e93',
    marginBottom: 2,
  },
  footerPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1c1c1e',
  },
  addToCartButton: {
    flex: 2,
    backgroundColor: '#007AFF',
    flexDirection: 'row',
    height: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  addToCartText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 8,
  },
  favoriteDetailsButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#FFF',
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },
});
