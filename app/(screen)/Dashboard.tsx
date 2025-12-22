// // import { Ionicons, MaterialIcons } from "@expo/vector-icons";
// // import { LinearGradient } from "expo-linear-gradient";
// // import { router } from "expo-router";
// // import React from "react";
// // import {
// //   StyleSheet,
// //   Text,
// //   TextInput,
// //   TouchableOpacity,
// //   View,
// // } from "react-native";

// // const Dashboard = () => {
// //   return (
// //     <LinearGradient colors={["#70F3FA", "#FFFFFF"]} style={{ flex: 1 }}>
// //       <View style={styles.topSection}>
// //         {/* Back + Title */}
// //         <View style={styles.headerRow}>
// //           <TouchableOpacity activeOpacity={0.7} onPress={() => router.back()}>
// //             <Ionicons name="chevron-back" size={24} color="#000" />
// //           </TouchableOpacity>

// //           <Text style={styles.headerText}>
// //             Select your location to share knowledge
// //           </Text>
// //         </View>

// //         {/* Search Bar */}
// //         <View style={styles.searchBox}>
// //           <MaterialIcons name="search" size={20} color="#003EF9" />
// //           <TextInput
// //             placeholder="Search your area, street name..."
// //             placeholderTextColor="#6B6B6B"
// //             style={styles.searchInput}
// //           />
// //         </View>
// //       </View>
// //     </LinearGradient>
// //   );
// // };

// // export default Dashboard;

// // /* ================= STYLES ================= */

// // const styles = StyleSheet.create({
// //   topSection: {
// //     width: "100%",
// //     paddingTop: 50,
// //     paddingBottom: 10,
// //     paddingHorizontal: 16,
// //     borderBottomWidth: 0.2,
// //   },

// //   headerRow: {
// //     flexDirection: "column",

// //     marginBottom: 10,
// //   },

// //   headerText: {
// //     fontSize: 14,
// //     fontWeight: "400",
// //     color: "#000000",
// //     marginLeft: 5,
// //     flexShrink: 1,
// //     fontFamily: "poppins",
// //   },

// //   searchBox: {
// //     flexDirection: "row",
// //     alignItems: "center",
// //     backgroundColor: "#ECEBEB",
// //     borderRadius: 9,
// //     paddingHorizontal: 10,
// //     height: 40,
// //     elevation: 2,
// //   },

// //   searchInput: {
// //     flex: 1,
// //     fontSize: 16,
// //     marginLeft: 8,
// //     color: "#000",
// //     fontWeight: "400",
// //     fontFamily: "Poppins",
// //   },

// //   mapContainer: {
// //     height: "50%",
// //   },
// // });

// import { Ionicons, MaterialIcons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";
// import * as Location from "expo-location";
// import React, { useEffect, useState } from "react";
// import {
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import BannerCarousel from "../Components/Banner";
// import { Image } from "expo-image";

// const NEAR_BOOKS = [
//   {
//     id: "1",
//     name: "NCERT Mathematics Class X",
//     image: "https://ncert.nic.in/textbook/pdf/jemh1cc.jpg",
//     mrp: 2000,
//     price: 1509,
//     distance: "2.5 km",
//   },
//   {
//     id: "2",
//     name: "NCERT Chemistry Class XII",
//     image: "https://ncert.nic.in/textbook/pdf/kech1cc.jpg",
//     mrp: 2500,
//     price: 1900,
//     distance: "2 km",
//   },
//   {
//     id: "3",
//     name: "NCERT Physics Class XI",
//     image: "https://ncert.nic.in/textbook/pdf/leph1cc.jpg",
//     mrp: 1000,
//     price: 763,
//     distance: "3 km",
//   },
// ];

// const Dashboard = () => {
//   const [liveAddress, setLiveAddress] = useState("Fetching location...");

//   useEffect(() => {
//     (async () => {
//       try {
//         // 1️⃣ Ask permission
//         const { status } = await Location.requestForegroundPermissionsAsync();
//         if (status !== "granted") {
//           setLiveAddress("Location permission denied");
//           return;
//         }

//         // 2️⃣ Get current GPS location
//         const location = await Location.getCurrentPositionAsync({
//           accuracy: Location.Accuracy.Balanced,
//         });

//         const { latitude, longitude } = location.coords;

//         // 3️⃣ Reverse geocode to address
//         const addressResponse = await Location.reverseGeocodeAsync({
//           latitude,
//           longitude,
//         });

//         if (addressResponse.length > 0) {
//           const addr = addressResponse[0];

//           // 4️⃣ Build readable address (India-friendly)
//           const formattedAddress = [
//             addr.name,
//             addr.city || addr.district,
//             addr.subregion, // area
//             addr.street,
//             addr.region, // state
//           ]
//             .filter(Boolean)
//             .join(", ");

//           setLiveAddress(formattedAddress);
//         }
//       } catch (error) {
//         console.log("Location error:", error);
//         setLiveAddress("Unable to fetch location");
//       }
//     })();
//   }, []);

//   return (
//     <LinearGradient colors={["#6FE9F0", "#CFF7FA"]} style={styles.container}>
//       {/* ===== HEADER ===== */}
//       <View style={styles.header}>
//         {/* Location + Profile */}
//         <View style={styles.headerRow}>
//           {/* Location */}
//           <TouchableOpacity activeOpacity={0.7} style={styles.locationBox}>
//             <Ionicons name="location-sharp" size={16} color="#000" />
//             <Text style={styles.locationTitle}>Home</Text>
//             <Ionicons name="chevron-down" size={16} color="#000" />
//           </TouchableOpacity>

//           {/* Right Icons */}
//           <View style={styles.rightIcons}>
//             {/* Coins */}
//             <View style={styles.coinBox}>
//               <View style={styles.rupeeIconWrapper}>
//                 <MaterialIcons
//                   name="currency-rupee"
//                   size={14}
//                   color="#E6CB00"
//                 />
//               </View>
//               <Text style={styles.coinText}>10</Text>
//             </View>

//             {/* Avatar */}
//             <View style={styles.avatar}>
//               <Ionicons name="person" size={24} color="#555" />
//             </View>
//           </View>
//         </View>

//         {/* Address */}
//         <Text style={styles.addressText} numberOfLines={1}>
//           {liveAddress}
//         </Text>

//         {/* Search Bar */}
//         <View style={styles.searchBox}>
//           <Ionicons name="search" size={18} color="#003EF9" />
//           <TextInput
//             placeholder="Search for your favorite Book"
//             placeholderTextColor="#000000E0"
//             style={styles.searchInput}
//           />
//           <TouchableOpacity>
//             <Ionicons name="mic" size={20} color="#000000" />
//           </TouchableOpacity>
//         </View>
//       </View>

//       {/* Coursel Section */}
//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//         style={styles.mainContent}
//       >
//         <BannerCarousel />
//         {/* Book Near Me */}
//         {/* ===== Book Near Me ===== */}
//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>Book Near Me</Text>
//             <Ionicons name="arrow-forward" size={18} color="#000" />
//           </View>

//           <ScrollView
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.bookList}
//           >
//             {NEAR_BOOKS.map((item) => (
//               <View key={item.id} style={styles.bookCard}>
//                 {/* Image */}
//                 <View style={styles.imageWrapper}>
//                   <Text style={styles.distanceBadge}>📍 {item.distance}</Text>
//                   <View style={styles.imagePlaceholder}>
//                     <Image
//                       source={{ uri: item.image }}
//                       style={styles.bookImage}
//                       resizeMode="cover"
//                     />
//                   </View>
//                 </View>

//                 {/* Book Info */}
//                 <Text style={styles.bookName} numberOfLines={2}>
//                   {item.name}
//                 </Text>

//                 <Text style={styles.mrp}>₹{item.mrp}</Text>

//                 <View style={styles.priceRow}>
//                   <Text style={styles.price}>₹{item.price}</Text>
//                 </View>

//                 <Text style={styles.buyText}>Buy at ₹{item.price}</Text>
//               </View>
//             ))}
//           </ScrollView>
//         </View>
//       </ScrollView>
//     </LinearGradient>
//   );
// };

// export default Dashboard;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },

//   header: {
//     paddingTop: 50,
//     paddingHorizontal: 16,
//     paddingBottom: 14,
//     height: "18.5%",
//   },

//   headerRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },

//   locationBox: {
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 0,
//   },

//   locationTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#000000",
//     marginHorizontal: 1,
//   },

//   addressText: {
//     fontSize: 12,
//     color: "#000000E0",
//     marginTop: 1,
//     fontWeight: 400,
//     marginBottom: 10,
//     width: "70%",
//   },

//   rightIcons: {
//     flexDirection: "row",
//     alignItems: "center",
//   },

//   coinBox: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#D9D9D900",
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     borderRadius: 7,
//     borderColor: "#6634C991",
//     borderWidth: 1,
//     marginRight: 10,
//   },
//   rupeeIconWrapper: {
//     width: 20,
//     height: 20,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: "#E6CB00",
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: 6,
//   },
//   coinText: {
//     fontSize: 16,
//     fontWeight: "bold",
//     marginLeft: 4,
//   },

//   avatar: {
//     width: 45,
//     height: 45,
//     borderRadius: "50%",
//     backgroundColor: "#CBE2FF",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   searchBox: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#ECEBEB",
//     borderRadius: 9,
//     paddingHorizontal: 12,
//     height: 42,
//     elevation: 3,
//   },

//   searchInput: {
//     flex: 1,
//     marginHorizontal: 5,
//     fontSize: 15,
//     color: "#000000E0",
//   },
//   mainContent: {
//     flex: 1,
//   },
//   scrollContent: {
//     paddingBottom: 20,
//   },
//   section: {
//     marginTop: 20,
//   },

//   sectionHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     paddingHorizontal: 16,
//     marginBottom: 10,
//   },

//   sectionTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#000",
//   },

//   bookList: {
//     paddingHorizontal: 12,
//   },

//   bookCard: {
//     width: 130,
//     marginRight: 12,
//   },

//   imageWrapper: {
//     position: "relative",
//   },

//   imagePlaceholder: {
//     height: 160,
//     borderRadius: 8,
//     backgroundColor: "#E6E6E6",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   distanceBadge: {
//     position: "absolute",
//     bottom: 6,
//     left: 6,
//     backgroundColor: "#fff",
//     fontSize: 10,
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     borderRadius: 10,
//     zIndex: 2,
//     elevation: 2,
//   },

//   bookName: {
//     fontSize: 12,
//     fontWeight: "600",
//     marginTop: 6,
//     color: "#000",
//   },

//   mrp: {
//     fontSize: 11,
//     color: "#777",
//     textDecorationLine: "line-through",
//   },

//   priceRow: {
//     flexDirection: "row",
//     alignItems: "center",
//   },

//   price: {
//     fontSize: 14,
//     fontWeight: "bold",
//     color: "#000",
//   },

//   buyText: {
//     fontSize: 12,
//     color: "#003EF9",
//     fontWeight: "600",
//     marginTop: 2,
//   },
//   bookImage: {
//   width: "100%",
//   height: "100%",
//   borderRadius: 8,
// },

// });

import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import * as Location from "expo-location";
import React, { useEffect, useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";



import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import BannerCarousel from "../Components/Banner";
import SuggestedBooksCart from "../Components/SuggestedBooksCart";
import { router } from "expo-router";

const NEAR_BOOKS = [
  {
    id: "1",
    name: "NCERT Mathematics Class X",
    image: "https://ncert.nic.in/textbook/pdf/jemh1cc.jpg",
    mrp: 2000,
    price: 1509,
    distance: "2.5 km",
  },
  {
    id: "2",
    name: "NCERT Chemistry Class XII",
    image: "https://ncert.nic.in/textbook/pdf/kech1cc.jpg",
    mrp: 2500,
    price: 1900,
    distance: "2 km",
  },
  {
    id: "3",
    name: "NCERT Physics Class XI",
    image: "https://ncert.nic.in/textbook/pdf/leph1cc.jpg",
    mrp: 1000,
    price: 763,
    distance: "3 km",
  },
];

// Responsive scaling utilities
const scale = (size: number, width: number) => (width / 375) * size;
const verticalScale = (size: number, height: number) => (height / 812) * size;
const moderateScale = (size: number, factor: number = 0.5, width: number) =>
  size + (scale(size, width) - size) * factor;

const Dashboard = () => {
  const { width, height } = useWindowDimensions();
  const [liveAddress, setLiveAddress] = useState("Fetching location...");
  const insets = useSafeAreaInsets();


  useEffect(() => {
    (async () => {
      try {
        // 1️⃣ Ask permission
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          setLiveAddress("Location permission denied");
          return;
        }

        // 2️⃣ Get current GPS location
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        const { latitude, longitude } = location.coords;

        // 3️⃣ Reverse geocode to address
        const addressResponse = await Location.reverseGeocodeAsync({
          latitude,
          longitude,
        });

        if (addressResponse.length > 0) {
          const addr = addressResponse[0];

          // 4️⃣ Build readable address (India-friendly)
          const formattedAddress = [
            addr.name,
            addr.city || addr.district,
            addr.subregion,
            addr.street,
            addr.region,
          ]
            .filter(Boolean)
            .join(", ");

          setLiveAddress(formattedAddress);
        }
      } catch (error) {
        console.log("Location error:", error);
        setLiveAddress("Unable to fetch location");
      }
    })();
  }, []);

  // Dynamic styles
  const styles = createStyles(width, height);

  return (
<View style={{flex:1}}>
      <LinearGradient colors={["#6FE9F0", "#CFF7FA"]} style={styles.container}>
      {/* ===== HEADER ===== */}
      <View style={styles.header}>
        {/* Location + Profile */}
        <View style={styles.headerRow}>
          {/* Location */}
          <TouchableOpacity activeOpacity={0.7} style={styles.locationBox}>
            <Ionicons
              name="location-sharp"
              size={scale(16, width)}
              color="#000"
            />
            <Text style={styles.locationTitle}>Home</Text>
            <Ionicons
              name="chevron-down"
              size={scale(16, width)}
              color="#000"
            />
          </TouchableOpacity>

          {/* Right Icons */}
          <View style={styles.rightIcons}>
            {/* Coins */}
            <View style={styles.coinBox}>
              <View style={styles.rupeeIconWrapper}>
                <MaterialIcons
                  name="currency-rupee"
                  size={scale(14, width)}
                  color="#E6CB00"
                />
              </View>
              <Text style={styles.coinText}>10</Text>
            </View>

            {/* Avatar */}
            <TouchableOpacity style={styles.avatar} onPress={()=>router.push('/(screen)/Profile')}>
              <Ionicons name="person" size={scale(24, width)} color="#555" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Address */}
        <Text style={styles.addressText} numberOfLines={1}>
          {liveAddress}
        </Text>

        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={scale(18, width)} color="#003EF9" />
          <TextInput
            placeholder="Search for your favorite Book"
            placeholderTextColor="#000000E0"
            showSoftInputOnFocus={false}
            style={styles.searchInput}
            onPress={()=>{router.push('/(screen)/SearchScreen')}}
          />
          <TouchableOpacity style={{borderLeftWidth:1, height:'100%', borderLeftColor:'#B6B6B67A', justifyContent:'center',alignItems:'center',paddingLeft:20}}>
            <Ionicons name="mic" size={scale(22, width)} color="#000000" />
          </TouchableOpacity>
        </View>
      </View>


      {/* Floating Upload Button - Positioned absolutely */}
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.floatingUploadButton}
        onPress={()=>router.push('/(screen)/UploadScreen1')}
      >
        <LinearGradient
          colors={["#44D6FF", "#002593"]}
          style={styles.uploadButtonGradient}
        >
          <Image source={require('../../assets/images/Sellbook.png')} 
          contentFit="contain"
          style={styles.uploadButtonImage}
          />
        </LinearGradient>
      </TouchableOpacity>

      {/* Coursel Section */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scrollContent]}
        style={styles.mainContent}
      >
        <BannerCarousel />

        {/* ===== Book Near Me ===== */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Book Near Me</Text>
            <Ionicons
              name="arrow-forward"
              size={scale(18, width)}
              color="#000"
              onPress={()=>router.push('/(screen)/BookNearMeScreen')}
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.bookList}
          >
            {NEAR_BOOKS.map((item) => (
              <View key={item.id} style={styles.bookCard}>
                {/* Image */}
                <View style={styles.imageWrapper}>
                  <View style={styles.distanceBadge}>
                    <Ionicons
                      name="location"
                      size={scale(10, width)}
                      color="#003EF9"
                    />
                    <Text style={styles.distanceText}>{item.distance}</Text>
                  </View>
                  <View style={styles.imagePlaceholder}>
                    <Image
                      source={{ uri: item.image }}
                      style={styles.bookImage}
                      contentFit="cover"
                    />
                  </View>
                </View>

                {/* Book Info */}
                <Text style={styles.bookName} numberOfLines={2}>
                  {item.name}
                </Text>

                <View style={styles.priceRow}>
                  <Text style={styles.mrp}>₹{item.mrp}</Text>
                  <Text style={styles.price}>₹{item.price}</Text>
                </View>

                <Text style={styles.buyText}>Buy at ₹{item.price}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
        {/* ===== Books Suggested For You ===== */}
        <SuggestedBooksCart />
      </ScrollView>
    </LinearGradient>
      {/* 👇 Fake dark navbar */}
  <View
    style={{
      height: insets.bottom,
      backgroundColor: "#111111", // dark navbar
    }}
  />
</View>
  );
};

export default Dashboard;

/* ================= RESPONSIVE STYLES ================= */

const createStyles = (width: number, height: number) => {
  const s = (size: number) => scale(size, width);
  const vs = (size: number) => verticalScale(size, height);
  const ms = (size: number, factor?: number) =>
    moderateScale(size, factor, width);

  return StyleSheet.create({
    container: {
      flex: 1,
    },

    header: {
      paddingTop: vs(50),
      paddingHorizontal: s(16),
      paddingBottom: vs(14),
      minHeight: vs(150),
    },

    headerRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },

    locationBox: {
      flexDirection: "row",
      alignItems: "center",
      gap: s(2),
    },

    locationTitle: {
      fontSize: ms(16),
      fontWeight: "bold",
      color: "#000000",
      marginHorizontal: s(1),
    },

    addressText: {
      fontSize: ms(12),
      color: "#000000E0",
      marginTop: vs(1),
      fontWeight: "400",
      marginBottom: vs(10),
      width: "70%",
    },

    rightIcons: {
      flexDirection: "row",
      alignItems: "center",
    },

    coinBox: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#D9D9D900",
      paddingHorizontal: s(10),
      paddingVertical: vs(5),
      borderRadius: ms(7),
      borderColor: "#6634C991",
      borderWidth: 1,
      marginRight: s(10),
    },

    rupeeIconWrapper: {
      width: s(20),
      height: s(20),
      borderRadius: s(10),
      borderWidth: 1,
      borderColor: "#E6CB00",
      justifyContent: "center",
      alignItems: "center",
      marginRight: s(6),
    },

    coinText: {
      fontSize: ms(16),
      fontWeight: "bold",
      marginLeft: s(4),
    },

    avatar: {
      width: s(45),
      height: s(45),
      borderRadius: s(22.5),
      backgroundColor: "#CBE2FF",
      justifyContent: "center",
      alignItems: "center",
    },

    searchBox: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#ECEBEB",
      borderRadius: ms(9),
      paddingHorizontal: s(12),
      height: vs(42),
      elevation: 3,
    },

    searchInput: {
      flex: 1,
      marginHorizontal: s(5),
      fontSize: ms(15),
      color: "#000000E0",
    },

    mainContent: {
      flex: 1,
      height: 50,
    },

    scrollContent: {
  
    },

    section: {
      marginTop: vs(20),
    },

    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: s(16),
      marginBottom: vs(10),
    },

    sectionTitle: {
      fontSize: ms(16),
      fontWeight: "bold",
      color: "#000",
    },

    bookList: {
      paddingHorizontal: s(15),
      paddingBottom: vs(5),
    },

    bookCard: {
      width: s(160),
      marginRight: s(16),
      backgroundColor: "#FFFFFF",
      borderRadius: ms(12),
      padding: s(12),
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
      borderWidth: 1,
      borderColor: "#F0F0F0",
    },

    imageWrapper: {
      position: "relative",
      borderRadius: ms(8),
      overflow: "hidden",
      backgroundColor: "#F8F9FA",
      marginBottom: vs(8),
    },

    imagePlaceholder: {
      height: vs(140),
      borderRadius: ms(8),
      backgroundColor: "#F5F5F5",
      overflow: "hidden",
    },

    distanceBadge: {
      position: "absolute",
      top: s(6),
      left: s(6),
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      fontSize: ms(10),
      fontWeight: "600",
      paddingHorizontal: s(8),
      paddingVertical: vs(4),
      borderRadius: ms(12),
      zIndex: 2,
      elevation: 2,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },

    distanceText: {
      fontSize: ms(10),
      fontWeight: "600",
      color: "#003EF9",
      marginLeft: s(2),
    },

    bookName: {
      fontSize: ms(13),
      fontWeight: "600",
      color: "#1A1A1A",
      lineHeight: ms(18),
      marginBottom: vs(2),
    },

    mrp: {
      fontSize: ms(12),
      color: "#999",
      textDecorationLine: "line-through",
      fontWeight: "500",
    },

    priceRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: vs(2),
    },

    price: {
      fontSize: ms(12),
      fontWeight: "600",
      color: "#000000E0",
    },

    buyText: {
      fontSize: ms(12),
      color: "#003EF9",
      fontWeight: "600",

      overflow: "hidden",
    },

    bookImage: {
      width: "100%",
      height: "100%",
    },

    // ==================== SUGGESTED BOOKS STYLES ====================
    suggestedGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      paddingHorizontal: s(16),
      justifyContent: "space-between",
    },

    suggestedCard: {
      width: (width - s(48)) / 3, // 3 cards per row with margins
      marginBottom: vs(16),
      backgroundColor: "#FFFFFF",
      borderRadius: ms(12),
      padding: s(8),
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
      borderWidth: 1,
      borderColor: "#F0F0F0",
    },

    suggestedImageWrapper: {
      position: "relative",
      height: vs(120),
      borderRadius: ms(8),
      overflow: "hidden",
      marginBottom: vs(8),
    },

    suggestedBookImage: {
      width: "100%",
      height: "100%",
    },

    uploadBadge: {
      position: "absolute",
      bottom: s(100),
      right: s(6),
    },

    suggestedBookName: {
      fontSize: ms(11),
      fontWeight: "600",
      color: "#1A1A1A",
      lineHeight: ms(14),
      textAlign: "center",
      marginBottom: vs(4),
    },

    suggestedPriceText: {
      fontSize: ms(12),
      color: "#003EF9",
      fontWeight: "600",
      textAlign: "center",
    },

    refreshButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: vs(12),
      gap: s(8),
    },

    refreshText: {
      fontSize: ms(14),
      color: "#003EF9",
      fontWeight: "600",
    },
    // ==================== FLOATING UPLOAD BUTTON ====================
    floatingUploadButton: {
      position: "absolute",
      bottom: vs(40), // Position above navigation buttons (adjust as needed)
      right: s(10),
      zIndex: 1000, // Ensure it's above other content
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 10,
      justifyContent:'center',
      alignItems:'center'
    },

    uploadButtonGradient: {
      width: s(56),
      height: s(56),
      borderRadius: s(28),
      justifyContent: "center",
      alignItems: "center",
    },
    uploadButtonImage: {
      width: s(30),
      height: s(30),
      top:3
    },
  });
};
