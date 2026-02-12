import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Example local images
const sarees = [
  require('../assets/images/sari1.jpeg'),
  require('../assets/images/sari2.jpeg'),
  require('../assets/images/sari3.jpeg'),
  require('../assets/images/sari4.jpeg'),
  require('../assets/images/sari5.jpeg'),
];

const suits = [
  require('../assets/images/suit/suit3.jpg'),
  require('../assets/images/suit/suit10.jpg'),
];

export default function Cart() {
  const [cartItems, setCartItems] = useState([
    { id: '1', name: 'Saree #5', price: 1300, qty: 1, image: sarees[4] },
    { id: '2', name: 'Suit #3', price: 2500, qty: 2, image: suits[0] },
    { id: '3', name: 'Suit #10', price: 3200, qty: 1, image: suits[1] },
  ]);

  const increaseQty = id =>
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  const decreaseQty = id =>
    setCartItems(prev =>
      prev.map(item =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item,
      ),
    );
  const removeItem = id =>
    setCartItems(prev => prev.filter(item => item.id !== id));
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Image source={item.image} style={styles.image} />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>₹{item.price}</Text>

        <View style={styles.qtyRow}>
          <TouchableOpacity onPress={() => decreaseQty(item.id)}>
            <Text style={styles.qtyBtn}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qty}>{item.qty}</Text>
          <TouchableOpacity onPress={() => increaseQty(item.id)}>
            <Text style={styles.qtyBtn}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity onPress={() => removeItem(item.id)}>
        <Image
          source={require('../assets/images/delete.png')}
          style={{ height: 20, width: 20 }}
        />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Cart</Text>
        <Text style={styles.headerSub}>{cartItems.length} items</Text>
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty}>Your cart is empty</Text>
        }
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.total}>Total: ₹ {totalAmount}</Text>
          <TouchableOpacity style={styles.checkoutBtn}>
            <Text style={styles.checkoutText}>Checkout</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFF' },

  header: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: '#EEE',
    backgroundColor: '#7B1E3A',
  },
  headerText: { fontSize: 22, color: '#fff', fontFamily: 'Poppins-Regular' },
  headerSub: {
    fontSize: 14,
    color: '#fff',
    marginTop: 4,
    fontFamily: 'Poppins-Regular',
  },

  item: {
    flexDirection: 'row',
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    alignItems: 'center',
  },
  image: { width: 70, height: 70, borderRadius: 10 },
  info: { flex: 1, marginLeft: 12 },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    fontFamily: 'Poppins-Regular',
  },
  price: {
    fontSize: 14,
    color: '#666',
    marginVertical: 4,
    fontFamily: 'Poppins-Regular',
  },
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  qty: { marginHorizontal: 10, fontSize: 15, fontFamily: 'Poppins-Regular' },
  qtyBtn: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FF3D00',
    paddingHorizontal: 6,
  },

  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: 16,
    borderTopWidth: 1,
    borderColor: '#EEE',
    backgroundColor: '#FFF',
  },
  total: {
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    marginBottom: 10,
    color: '#333',
  },
  checkoutBtn: {
    backgroundColor: '#F6E7EB',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  checkoutText: { color: '#000', fontSize: 16, fontFamily: 'Poppins-Regular' },

  empty: { textAlign: 'center', marginTop: 50, color: '#999', fontSize: 16 },
});
