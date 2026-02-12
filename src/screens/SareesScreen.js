import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity,StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppStatusBar from '../components/AppStatusBar';

const sarees = [
  require('../assets/images/sari1.jpeg'),
  require('../assets/images/sari2.jpeg'),
  require('../assets/images/sari3.jpeg'),
  require('../assets/images/sari4.jpeg'),
  require('../assets/images/sari5.jpeg'),
  require('../assets/images/sari6.jpeg'),
  require('../assets/images/sari7.jpeg'),
  require('../assets/images/sari8.jpeg'),
  require('../assets/images/sari9.jpeg'),
  require('../assets/images/sari10.jpeg'),
];

// Create products for sarees
const PRODUCTS = sarees.map((img, index) => ({
  id: `sari${index + 1}`,
  type: 'Saree',
  title: [
    'Elegant Silk Saree',
    'Designer Georgette Saree',
    'Traditional Cotton Saree',
    'Party Wear Chiffon Saree',
    'Casual Linen Saree',
    'Festive Banarasi Saree',
    'Modern Printed Saree',
    'Luxury Velvet Saree',
    'Premium Chiffon Saree',
    'Bridal Collection Saree',
  ][index],
  image: img,
  price: Math.floor(Math.random() * 2000 + 1000),
  discount: 20,
}));

const ProductCard = ({ item, navigation }) => {
  const discountedPrice = (item.price * (100 - item.discount)) / 100;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('ProductDetail', { product: item })}
    >
      <Image source={item.image} style={styles.productImage} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.type}>{item.type}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.discountedPrice}>₹{discountedPrice.toFixed(0)}</Text>
          <Text style={styles.originalPrice}>₹{item.price}</Text>
          <Text style={styles.discount}>{item.discount}% OFF</Text>
        </View>
        <TouchableOpacity style={styles.buyBtn}>
          <Text style={styles.buyText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default function SareesScreen({ navigation }) {
  return (
    <>
      <StatusBar backgroundColor="#7B1E3A" barStyle="light-content" />
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Sarees Collection</Text>
          <View style={styles.placeholder} />
        </View>

        <FlatList
          data={PRODUCTS}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <ProductCard item={item} navigation={navigation} />}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { 
    flex: 1, 
    backgroundColor: '#FAFAFA' 
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: '#7B1E3A',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  backText: {
    fontSize: 28,
    color: '#fff',
    fontFamily: 'Poppins-Regular',
  },

  headerTitle: {
    fontSize: 20,
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
    letterSpacing: 1,
  },

  placeholder: {
    width: 40,
  },

  listContent: {
    padding: 12,
    paddingBottom: 20,
  },

  row: {
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    flex: 1,
    marginHorizontal: 6,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  productImage: {
    width: '100%',
    height: 180,
    resizeMode: 'contain',
  },

  info: {
    padding: 12,
    backgroundColor: '#F6E7EB',
  },

  title: {
    fontSize: 14,
    color: '#7B1E3A',
    fontFamily: 'Poppins-SemiBold',
    marginBottom: 2,
  },

  type: {
    fontSize: 11,
    color: '#666',
    marginBottom: 6,
    fontFamily: 'Poppins-Regular',
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    flexWrap: 'wrap',
  },

  discountedPrice: {
    fontSize: 16,
    color: '#7B1E3A',
    fontFamily: 'Poppins-Bold',
    marginRight: 6,
  },

  originalPrice: {
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
    marginRight: 6,
    fontFamily: 'Poppins-Regular',
  },

  discount: {
    fontSize: 11,
    color: '#FF3D00',
    fontFamily: 'Poppins-SemiBold',
    backgroundColor: '#FFE8E0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },

  buyBtn: {
    backgroundColor: '#7B1E3A',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },

  buyText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: 'Poppins-SemiBold',
  },
});