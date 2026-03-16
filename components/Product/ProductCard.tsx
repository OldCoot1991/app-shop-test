import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Product } from '../../types/product';
import { Ionicons } from '@expo/vector-icons';
import { useFavoritesStore } from '../../store/useFavoritesStore';

interface ProductCardProps {
  product: Product;
  onPress?: (product: Product) => void;
  onAddToCart?: (product: Product) => void;
}

const BASE_IMG_URL = 'https://market.eco07.ru';

export default function ProductCard({ product, onPress, onAddToCart }: ProductCardProps) {
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const favorite = isFavorite(product.id);

  // Use the miniatureUrl if available, prepend the base domain, otherwise use a placeholder
  const imageUrl = product.images?.[0]?.miniatureUrl 
    ? `${BASE_IMG_URL}${product.images[0].miniatureUrl}` 
    : 'https://via.placeholder.com/150';

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress?.(product)}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
        <TouchableOpacity 
          style={styles.favoriteButton} 
          onPress={() => toggleFavorite(product)}
        >
          <Ionicons 
            name={favorite ? "heart" : "heart-outline"} 
            size={22} 
            color={favorite ? "#FF3B30" : "#8e8e93"} 
          />
        </TouchableOpacity>
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.price}>{product.salePrice} ₽</Text>
        
        <TouchableOpacity 
          style={styles.addButton} 
          onPress={() => onAddToCart?.(product)}
        >
          <Text style={styles.addButtonText}>В корзину</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16, // softer edges
    marginBottom: 16,
    marginHorizontal: 8,
    flex: 1, // Let flatlist figure out the width
    minWidth: '45%', // ensure it doesn't get too narrow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1, // Make sure image is a nice square
    backgroundColor: '#f9f9f9',
    position: 'relative',
  },
  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 6,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  infoContainer: {
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 14,
    color: '#2d3436',
    fontWeight: '500',
    marginBottom: 8,
    lineHeight: 20,
    minHeight: 40, // consistent height for 2 lines
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0984e3',
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: '#0984e3',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
