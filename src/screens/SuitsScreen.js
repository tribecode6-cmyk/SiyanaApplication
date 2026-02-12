import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppStatusBar from '../components/AppStatusBar';
import Icon from 'react-native-vector-icons/Ionicons'; // <-- make sure you have react-native-vector-icons installed

const suits = [
  require('../assets/images/suit/suit1.jpg'),
  require('../assets/images/suit/suit2.jpg'),
  require('../assets/images/suit/suit3.jpg'),
  require('../assets/images/suit/suit4.jpg'),
  require('../assets/images/suit/suit5.jpg'),
  require('../assets/images/suit/suit6.jpg'),
  require('../assets/images/suit/suit7.jpg'),
  require('../assets/images/suit/suit8.jpg'),
  require('../assets/images/suit/suit9.jpg'),
  require('../assets/images/suit/suit10.jpg'),
  require('../assets/images/suit/suit11.jpg'),
];

const PRODUCTS = suits.map((img, index) => ({
  id: `suit${index + 1}`,
  type: 'Suit',
  title: [
    'Elegant Designer Suit',
    'Party Wear Suit',
    'Traditional Embroidered Suit',
    'Casual Cotton Suit',
    'Premium Silk Suit',
    'Festive Occasion Suit',
    'Modern Printed Suit',
    'Luxury Velvet Suit',
    'Comfort Linen Suit',
    'Stylish Georgette Suit',
    'Bridal Collection Suit',
  ][index],
  image: img,
  price: Math.floor(Math.random() * 3000 + 1500),
  discount: 20,
}));

const ProductCard = ({ item, navigation }) => {
  const discountedPrice = (item.price * (100 - item.discount)) / 100;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('ProductDetail', { product: item })}
    >
      <Image source={item.image} resizeMode="contain" style={styles.productImage} />
      <View style={styles.info}>
        <Text style={styles.title}>{item.title}</Text>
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

export default function SuitsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <AppStatusBar backgroundColor="#7B1E3A" barStyle="light-content" />

     
 <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Suits Collection</Text>
        <View style={{ width: 24 }} />
      </View>
      <FlatList
        data={PRODUCTS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ProductCard item={item} navigation={navigation} />}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={{ padding: 8, paddingBottom: 16 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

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
  backBtn: {
    marginRight: 12,
  },
  headerText: {
    fontSize: 22,
    color: '#fff',
    fontFamily: 'Poppins-SemiBold',
  },

  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  card: {
    backgroundColor: '#FFF4E6',
    borderRadius: 14,
    overflow: 'hidden',
    flex: 1,
    marginHorizontal: 4,
  },
  productImage: {
    width: '100%',
    height: 140,
    resizeMode: 'contain',
  },
  info: {
    padding: 8,
  },
  title: {
    fontSize: 14,
    color: '#7B1E3A',
  },
  type: {
    fontSize: 12,
    color: '#555',
    marginVertical: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    flexWrap: 'wrap',
  },
  discountedPrice: {
    fontSize: 14,
    color: '#7B1E3A',
    marginRight: 6,
  },
  originalPrice: {
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
    marginRight: 6,
  },
  discount: {
    fontSize: 12,
    color: '#FF3D00',
  },
  buyBtn: {
    backgroundColor: '#7B1E3A',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  buyText: {
    color: '#fff',
    fontSize: 12,
  },
  
});
