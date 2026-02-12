import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppStatusBar from "../components/AppStatusBar";

const { width } = Dimensions.get('window');

const images = [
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

const categories = [
  {
    id: 'sarees',
    name: 'Sarees',
    image: require('../assets/images/sari1.jpeg'),
    screen: 'SareesScreen',
    color: '#F6E7EB',
  },
  {
    id: 'suits',
    name: 'Suits',
    image: require('../assets/images/suit/suit1.jpg'),
    screen: 'SuitsScreen',
    color: '#FFF4E6',
  },
];

export default function Home({ navigation }) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const onScroll = (e) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

  const CategoryCard = ({ item, index }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
      Animated.spring(scaleAnim, {
        toValue: 0.95,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }).start();
    };

    return (
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={() => navigation.navigate(item.screen)}
        style={styles.categoryCardWrapper}
      >
        <Animated.View
          style={[
            styles.categoryCard,
            { backgroundColor: item.color, transform: [{ scale: scaleAnim }] },
          ]}
        >
          <View style={styles.categoryImageContainer}>
            <Image source={item.image} style={styles.categoryImage} />
          </View>
          <Text style={styles.categoryText}>{item.name}</Text>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <AppStatusBar backgroundColor="#7B1E3A" barStyle="light-content" />
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.iconButton}>
            <Image
              source={require('../assets/images/bell.png')}
              style={styles.bellIcon}
            />
          </TouchableOpacity>
          <Text style={styles.topBarTitle}>SIYANA</Text>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigation.navigate('Profile')}
          >
            <Image
              source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
              style={styles.profileImage}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          <Animated.View
            style={[
              styles.header,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.brand}>SIYANA</Text>
            <Text style={styles.tagline}>Elegance in Every Drape ✨</Text>
          </Animated.View>

          <View style={styles.carouselContainer}>
            <ScrollView
              ref={scrollRef}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onScroll={onScroll}
              scrollEventThrottle={16}
              decelerationRate="fast"
            >
              {images.map((img, index) => (
                <View key={index} style={styles.imageWrapper}>
                  <Image source={img} style={styles.image} />
                </View>
              ))}
            </ScrollView>

            <View style={styles.dots}>
              {images.map((_, i) => (
                <View
                  key={i}
                  style={[styles.dot, activeIndex === i && styles.activeDot]}
                />
              ))}
            </View>
          </View>

          <Animated.View
            style={[styles.offer, { opacity: fadeAnim }]}
          >
            <View style={styles.offerBadge}>
              <Text style={styles.offerBadgeText}>LIMITED OFFER</Text>
            </View>
            <Text style={styles.offerTitle}>Buy One Get One FREE</Text>
            <Text style={styles.offerSub}>Premium Sarees for Modern Women</Text>
          </Animated.View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Shop by Collection</Text>
            <View style={styles.sectionUnderline} />
          </View>

          <View style={styles.categories}>
            {categories.map((item, index) => (
              <CategoryCard key={item.id} item={item} index={index} />
            ))}
          </View>

          <View style={styles.featuresContainer}>
            <FeatureItem
              icon="🚚"
              title="Free Shipping"
              subtitle="On orders above ₹999"
            />
            <FeatureItem
              icon="🔄"
              title="Easy Returns"
              subtitle="7 days return policy"
            />
            <FeatureItem
              icon="💯"
              title="Authentic"
              subtitle="100% genuine products"
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const FeatureItem = ({ icon, title, subtitle }) => (
  <View style={styles.featureItem}>
    <Text style={styles.featureIcon}>{icon}</Text>
    <Text style={styles.featureTitle}>{title}</Text>
    <Text style={styles.featureSubtitle}>{subtitle}</Text>
  </View>
);

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  content: {
    paddingBottom: 30,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#7B1E3A',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  topBarTitle: {
    color: '#fff',
    fontSize: 20,
    letterSpacing: 4,
    fontFamily: 'Poppins-SemiBold',
  },
  iconButton: {
    padding: 4,
  },
  bellIcon: {
    height: 28,
    width: 28,
    tintColor: '#fff',
  },
  profileImage: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#fff',
  },
  header: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 16,
  },
  brand: {
    fontSize: 36,
    fontFamily: 'Poppins-Bold',
    color: '#7B1E3A',
    letterSpacing: 2,
  },
  tagline: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: '#666',
    marginTop: 4,
  },
  carouselContainer: {
    marginBottom: 8,
  },
  imageWrapper: {
    width,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: width - 32,
    height: 420,
    borderRadius: 16,
    resizeMode: 'contain',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E2B7C2',
    marginHorizontal: 4,
  },
  activeDot: {
    width: 24,
    backgroundColor: '#7B1E3A',
  },
  offer: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  offerBadge: {
    backgroundColor: '#7B1E3A',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  offerBadgeText: {
    color: '#fff',
    fontSize: 11,
    fontFamily: 'Poppins-SemiBold',
    letterSpacing: 1.5,
  },
  offerTitle: {
    fontSize: 26,
    fontFamily: 'Poppins-Bold',
    color: '#7B1E3A',
    textAlign: 'center',
  },
  offerSub: {
    fontSize: 15,
    fontFamily: 'Poppins-Regular',
    color: '#666',
    marginTop: 6,
    textAlign: 'center',
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Poppins-SemiBold',
    color: '#333',
  },
  sectionUnderline: {
    width: 60,
    height: 3,
    backgroundColor: '#7B1E3A',
    borderRadius: 2,
    marginTop: 6,
  },
  categories: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 32,
  },
  categoryCardWrapper: {
    flex: 1,
    marginHorizontal: 6,
  },
  categoryCard: {
    height: 140,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  categoryImageContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    overflow: 'hidden',
    marginBottom: 12,
    borderWidth: 3,
    borderColor: '#fff',
    backgroundColor: '#fff',
  },
  categoryImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  categoryText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#7B1E3A',
    fontSize: 16,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingVertical: 24,
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  featureTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 13,
    color: '#333',
    textAlign: 'center',
  },
  featureSubtitle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
    marginTop: 2,
  },
});