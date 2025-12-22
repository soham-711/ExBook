import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  TouchableOpacity,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from 'expo-image-picker';

const UploadScreen3 = () => {
  const { width } = useWindowDimensions();
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  
  const location = "Action Area 1,1/2, Newtown, New Town, Cria, DS Block(Newtown) tutor 24 pargana West Bengal 74__";

  // Check if at least 3 images are selected
  const isFormValid = selectedImages.length >= 3;

  const handleBack = () => {
    router.back();
  };

  const handleNext = () => {
    if (isFormValid) {
      console.log("Form data ready for backend:", {
        images: selectedImages,
        location: location,
      });
      // router.push("/next-screen");
    } else {
      Alert.alert("Upload Required", "Please upload at least 3 images (Front cover, Back cover, and Index page)");
    }
  };

  // Pick image from gallery
  const handlePickImage = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (!permissionResult.granted) {
        Alert.alert("Permission Required", "We need access to your photos to upload book images");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "images",
        allowsMultipleSelection: true,
        quality: 0.8,
        allowsEditing: false,
        selectionLimit: 10 - selectedImages.length, // Max 10 images total
      });

      if (!result.canceled && result.assets) {
        const newImages = result.assets.map(asset => asset.uri);
        const updatedImages = [...selectedImages, ...newImages].slice(0, 10); // Limit to 10 images
        setSelectedImages(updatedImages);
        
        if (updatedImages.length >= 10) {
          Alert.alert("Maximum Limit", "You can upload maximum 10 images");
        }
      }
    } catch (error) {
      console.error("Error picking image:", error);
      Alert.alert("Error", "Failed to pick image. Please try again.");
    }
  };

  // Take photo with camera
  const handleTakePhoto = async () => {
    try {
      const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
      
      if (!permissionResult.granted) {
        Alert.alert("Permission Required", "We need camera access to take photos of your book");
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        quality: 0.8,
        allowsEditing: false,
      });

      if (!result.canceled && result.assets[0]) {
        if (selectedImages.length >= 10) {
          Alert.alert("Maximum Limit", "You can upload maximum 10 images");
          return;
        }
        
        setSelectedImages([...selectedImages, result.assets[0].uri]);
      }
    } catch (error) {
      console.error("Error taking photo:", error);
      Alert.alert("Error", "Failed to take photo. Please try again.");
    }
  };

  const handleRemoveImage = (index: number) => {
    const newImages = [...selectedImages];
    newImages.splice(index, 1);
    setSelectedImages(newImages);
  };

  const handleChangeLocation = () => {
    console.log("Change location");
  };

  const handleSaveLocation = () => {
    console.log("Save location");
  };

  return (
    <LinearGradient colors={["#70F3FA", "#FFFFFF"]} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        {/* ---------- HEADER ---------- */}
        <View style={styles.header}>
          <Ionicons 
            name="arrow-back-outline" 
            size={24} 
            color="#131E1E" 
            onPress={handleBack}
          />
          <Text style={styles.headerTitle}>Shear Books</Text>
        </View>

        {/* ---------- BANNER ---------- */}
        <View style={styles.bannerWrapper}>
          <Image
            source={require("../../assets/images/donate-book.png")}
            style={[styles.bannerImage, { width: width - 32 }]}
            resizeMode="cover"
          />
        </View>

        {/* ---------- FORM ---------- */}
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.formCard}>
            {/* Upload Photos Section */}
            <Text style={styles.sectionTitle}>D. Upload Photos</Text>
            
            <View style={styles.noteBox}>
              <Text style={styles.noteText}>
                Note: Please upload photos of the front cover, back cover, and index page. 
                If you have any torn or damaged pages, upload photos of those as well.
              </Text>
            </View>

            {/* Upload Area */}
            <View style={styles.uploadArea}>
              <Ionicons name="cloud-upload-outline" size={40} color="#003EF9" />
              <Text style={styles.uploadTitle}>Choose a file or take a picture</Text>
              <Text style={styles.uploadSubtitle}>
                JPEG, PNG formats, up to 50MB
              </Text>
              
              <TouchableOpacity style={styles.browseButton} onPress={handlePickImage}>
                <Text style={styles.browseButtonText}>Browse File</Text>
              </TouchableOpacity>
              
              <Text style={styles.orText}>or</Text>
              
              <TouchableOpacity style={styles.cameraButton} onPress={handleTakePhoto}>
                <Ionicons name="camera-outline" size={20} color="#003EF9" />
                <Text style={styles.cameraButtonText}>Take Photo</Text>
              </TouchableOpacity>
            </View>

            {/* Selected Images */}
            {selectedImages.length > 0 && (
              <View style={styles.selectedImagesContainer}>
                <Text style={styles.selectedImagesTitle}>
                  Selected Images ({selectedImages.length}/10)
                </Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={styles.imagesContainer}>
                    {selectedImages.map((imageUri, index) => (
                      <View key={index} style={styles.imageItem}>
                        <Image 
                          source={{ uri: imageUri }} 
                          style={styles.selectedImage} 
                          resizeMode="cover"
                        />
                        <TouchableOpacity 
                          style={styles.removeImageButton}
                          onPress={() => handleRemoveImage(index)}
                        >
                          <Ionicons name="close-circle" size={20} color="#FF3B30" />
                        </TouchableOpacity>
                        <Text style={styles.imageLabel}>
                          {index === 0 ? "Front" : 
                           index === 1 ? "Back" : 
                           index === 2 ? "Index" : 
                           `Extra ${index - 2}`}
                        </Text>
                      </View>
                    ))}
                  </View>
                </ScrollView>
                {selectedImages.length < 3 && (
                  <Text style={styles.minImagesWarning}>
                    * Please upload at least 3 images (Front cover, Back cover, Index page)
                  </Text>
                )}
              </View>
            )}

            {/* Pickup Location Section */}
            <View style={styles.locationSection}>
              <Text style={styles.sectionTitle}>E. Pickup Location</Text>
              
              <View style={styles.locationCard}>
                <Ionicons name="location-outline" size={24} color="#003EF9" />
                <Text style={styles.locationText}>{location}</Text>
              </View>

              <View style={styles.locationButtons}>
                <TouchableOpacity 
                  style={[styles.locationButton, styles.changeButton]}
                  onPress={handleChangeLocation}
                >
                  <Text style={styles.changeButtonText}>Change Location</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={[styles.locationButton, styles.saveButton]}
                  onPress={handleSaveLocation}
                >
                  <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Next Button */}
            <TouchableOpacity 
              style={[styles.nextButton, !isFormValid && styles.nextButtonDisabled]} 
              onPress={handleNext}
              disabled={!isFormValid}
            >
              <Text style={[styles.nextText, !isFormValid && styles.nextTextDisabled]}>
                Next
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default UploadScreen3;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },

  /* Header */
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "400",
    marginLeft: 10,
  },

  /* Banner */
  bannerWrapper: {
    alignItems: "center",
    marginVertical: 8,
    position: "relative",
  },
  bannerImage: {
    height: 160,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: "#003EF9",
  },
  bannerTextContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 62, 249, 0.1)",
    borderRadius: 9,
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  bannerSubtitle: {
    fontSize: 14,
    fontWeight: "500",
    color: "#FFFFFF",
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    marginTop: 4,
  },

  /* Form Card */
  formCard: {
    backgroundColor: "#BDF4FF",
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 14,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },

  /* Section Title */
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 16,
    color: "#000000E0",
  },

  /* Note Box */
  noteBox: {
    backgroundColor: "rgba(207, 250, 254, 0.5)",
    borderWidth: 2,
    borderColor: "#44D6FF",
    borderRadius: 10,
    borderStyle: "dashed",
    padding: 12,
    marginBottom: 16,
  },
  noteText: {
    fontSize: 11,
    color: "#4b5563",
    lineHeight: 16,
  },

  /* Upload Area */
  uploadArea: {
    backgroundColor: "rgba(255, 255, 255, 0.36)",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#44D6FF",
    borderStyle: "dashed",
    alignItems: "center",
    padding: 20,
    marginBottom: 20,
  },
  uploadTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#000000",
    marginTop: 12,
    marginBottom: 4,
  },
  uploadSubtitle: {
    fontSize: 12,
    color: "#666666",
    marginBottom: 16,
    textAlign: "center",
  },
  browseButton: {
    backgroundColor: "rgba(20, 218, 232, 0.9)",
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
  },
  browseButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  orText: {
    fontSize: 12,
    color: "#666666",
    marginVertical: 8,
  },
  cameraButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cameraButtonText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#003EF9",
  },

  /* Selected Images */
  selectedImagesContainer: {
    marginBottom: 20,
  },
  selectedImagesTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000000",
    marginBottom: 12,
  },
  imagesContainer: {
    flexDirection: "row",
    gap: 12,
  },
  imageItem: {
    alignItems: "center",
    position: "relative",
  },
  selectedImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#44D6FF",
  },
  removeImageButton: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
  },
  imageLabel: {
    fontSize: 10,
    color: "#666666",
    marginTop: 4,
  },
  minImagesWarning: {
    fontSize: 11,
    color: "#FF3B30",
    marginTop: 8,
    fontStyle: "italic",
  },

  /* Location Section */
  locationSection: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "rgba(0, 62, 249, 0.2)",
  },
  locationCard: {
    backgroundColor: "rgba(255, 255, 255, 0.36)",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#44D6FF",
    padding: 16,
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
  },
  locationText: {
    fontSize: 14,
    color: "#000000",
    lineHeight: 20,
    marginLeft: 12,
    flex: 1,
  },
  locationButtons: {
    flexDirection: "row",
    gap: 12,
  },
  locationButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  changeButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#44D6FF",
  },
  changeButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#003EF9",
  },
  saveButton: {
    backgroundColor: "rgba(20, 218, 232, 0.9)",
  },
  saveButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  /* Next Button */
  nextButton: {
    backgroundColor: "rgba(20, 218, 232, 0.9)",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  nextButtonDisabled: {
    backgroundColor: "rgba(156, 163, 175, 0.5)",
  },
  nextText: {
    fontSize: 16,
    fontWeight: "700",
    color: "rgba(255,255,255,0.78)",
  },
  nextTextDisabled: {
    color: "rgba(107, 114, 128, 0.7)",
  },
});