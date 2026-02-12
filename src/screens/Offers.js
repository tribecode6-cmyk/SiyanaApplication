import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const sarees = [
  require('../assets/images/sari1.jpeg'),
  require('../assets/images/sari2.jpeg'),
  require('../assets/images/sari3.jpeg'),
  require('../assets/images/sari4.jpeg'),
  require('../assets/images/sari5.jpeg'),
];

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

// Combine products
const PRODUCTS = [
  ...sarees.map((img, index) => ({
    id: `sari${index + 1}`,
    type: 'Saree',
    title: [
      'Elegant Silk Saree',
      'Designer Georgette Saree',
      'Traditional Cotton Saree',
      'Party Wear Chiffon Saree',
      'Casual Linen Saree',
    ][index], // Pick a nice name per index
    image: img,
    price: Math.floor(Math.random() * 2000 + 1000),
    discount: 20,
  })),
  ...suits.map((img, index) => ({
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
      'Formal Work Suit',
      'Bridal Collection Suit',
    ][index], // Pick a nice name per index
    image: img,
    price: Math.floor(Math.random() * 3000 + 1500),
    discount: 20,
  })),
];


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


export default function OffersScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Offers</Text>
      </View>

      <FlatList
        data={PRODUCTS}
        keyExtractor={item => item.id}
  renderItem={({ item }) => (
          <ProductCard item={item} navigation={navigation} />
        )}        numColumns={2}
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
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderColor: '#EEE',
    backgroundColor: '#7B1E3A',
    alignItems:"center",
    justifyContent:"center",

  },
  headerText: {
    fontSize: 22,
    color: '#fff',
    fontFamily: 'Poppins-Regular',

  },

  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  card: {
    backgroundColor: '#F6E7EB',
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
