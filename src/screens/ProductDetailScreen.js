import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  Dimensions, 
  StatusBar 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const ProductDetailScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const discountedPrice = (product.price * (100 - product.discount)) / 100;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{product.title}</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Image source={product.image} style={styles.productImage} />

        {/* Product Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.type}>{product.type}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.discountedPrice}>₹{discountedPrice.toFixed(0)}</Text>
            <Text style={styles.originalPrice}>₹{product.price}</Text>
            <Text style={styles.discount}>{product.discount}% OFF</Text>
          </View>

          {/* Dummy Description */}
         <Text style={styles.description}>
  This is a beautiful and high-quality {product.type}. 
  Its design combines modern and traditional styles. 
  Made from lightweight and comfortable fabric, perfect for any occasion. 
  The colors and patterns are long-lasting. 
  Easy to wash and iron, keeping it fresh always. 
  Ideal blend of fashion and comfort. 
  A must-have addition to your wardrobe. 
  Perfect for special occasions and festivals.
</Text>

          {/* Add to Cart Button */}
          <TouchableOpacity style={styles.addToCartBtn}>
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProductDetailScreen;

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#7B1E3A',
    justifyContent: 'space-between',
  },
  backText: {
    fontSize: 24,
    color: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    color: '#fff',
    fontFamily: 'Poppins-Medium',
  },

  container: { paddingBottom: 30, alignItems: 'center' },

  productImage: {
    width: width,
    height: width,
    resizeMode: 'contain',
    backgroundColor: '#F6E7EB',
  },

  infoContainer: {
    width: width - 32,
    marginTop: 16,
  },
  title: { fontSize: 20,     fontFamily: 'Poppins-Medium',
 color: '#7B1E3A', marginBottom: 4 },
  type: { fontSize: 14, color: '#555', marginBottom: 8 ,    fontFamily: 'Poppins-Medium',
},
  priceRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  discountedPrice: { fontSize: 18,    fontFamily: 'Poppins-Medium',
 color: '#7B1E3A', marginRight: 8 },
  originalPrice: { fontSize: 14, color: '#999', textDecorationLine: 'line-through', marginRight: 8 ,    fontFamily: 'Poppins-Medium',
},
  discount: { fontSize: 14, color: '#FF3D00',     fontFamily: 'Poppins-Medium',
 },

  description: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
    marginBottom: 20,
        fontFamily: 'Poppins-Medium',

  },

  addToCartBtn: {
    backgroundColor: '#FF3D00',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  addToCartText: { color: '#FFF', fontSize: 16,     fontFamily: 'Poppins-Medium',
 },
});
