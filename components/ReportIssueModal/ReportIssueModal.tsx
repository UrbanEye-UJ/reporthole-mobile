import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  FlatList,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Location from "expo-location";

const ISSUE_TYPES = [
  "POTHOLE",
  "CRACK",
  "FADED_MARKINGS",
  "DAMAGED_SIGN",
  "BLOCKED_DRAIN",
  "BROKEN_TRAFFIC_LIGHT",
];

type Props = {
  visible: boolean;
  onClose: () => void;
};

export default function ReportIssueModal({ visible, onClose }: Props) {
    const [type, setType] = useState(ISSUE_TYPES[0]);
    const [description, setDescription] = useState("");
    const [image, setImage] = useState<string | null>(null);
    const [showPicker, setShowPicker] = useState(false);
    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef<any>(null);

    const takePicture = async () => {
        if (cameraRef.current) {
            const photo = await cameraRef.current.takePictureAsync();
            setImage(photo.uri);
        }
    };

    const convertToBase64 = async (uri: string) => {
        const response = await fetch(uri);
        const blob = await response.blob();
        return await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
            const base64data = reader.result as string;
            resolve(base64data.split(",")[1]); // remove "data:image/jpeg;base64,"
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    };

    const getLocation = async () => {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") return null;

        const loc = await Location.getCurrentPositionAsync({});
        return {
            latitude: loc.coords.latitude,
            longitude: loc.coords.longitude,
        };
    };

    const handleSubmit = () => {
        if (!description || !image) {
        Alert.alert("Missing Info", "Please add description and capture image");
        return;
        }
        console.log({ type, description, image });
        setDescription("");
        setImage(null);
        setType(ISSUE_TYPES[0]);
        onClose();
    };

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.overlay}>
                <View style={styles.card}>
                    <Text style={styles.title}>Report Issue</Text>

                    {!permission?.granted && (
                    <TouchableOpacity style={styles.button} onPress={requestPermission}>
                        <Text style={styles.buttonText}>Allow Camera Access</Text>
                    </TouchableOpacity>
                    )}

                    {/* Custom Dropdown */}
                    <Text style={styles.label}>Issue Type</Text>
                    <TouchableOpacity
                    style={styles.dropdownButton}
                    onPress={() => setShowPicker(true)}
                    >
                    <Text style={styles.dropdownButtonText}>{type}</Text>
                    <Text style={styles.dropdownArrow}>▼</Text>
                    </TouchableOpacity>

                    {/* Picker Modal */}
                    <Modal
                    visible={showPicker}
                    transparent
                    animationType="fade"
                    onRequestClose={() => setShowPicker(false)}
                    >
                    <TouchableOpacity
                        style={styles.pickerOverlay}
                        activeOpacity={1}
                        onPress={() => setShowPicker(false)}
                    >
                        <View style={styles.pickerBox}>
                        <Text style={styles.pickerTitle}>Select Issue Type</Text>
                        <FlatList
                            data={ISSUE_TYPES}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                            <TouchableOpacity
                                style={[
                                styles.pickerItem,
                                item === type && styles.pickerItemSelected,
                                ]}
                                onPress={() => {
                                setType(item);
                                setShowPicker(false);
                                }}
                            >
                                <Text
                                style={[
                                    styles.pickerItemText,
                                    item === type && styles.pickerItemTextSelected,
                                ]}
                                >
                                {item}
                                </Text>
                            </TouchableOpacity>
                            )}
                        />
                        </View>
                    </TouchableOpacity>
                    </Modal>

                    {/* Description */}
                    <Text style={styles.label}>Description</Text>
                    <TextInput
                    style={styles.input}
                    placeholder="Describe the issue..."
                    value={description}
                    onChangeText={setDescription}
                    />

                    {/* Camera */}
                    {permission?.granted && !image && (
                    <CameraView style={styles.camera} facing="back" ref={cameraRef} />
                    )}

                    {/* Preview */}
                    {image && <Image source={{ uri: image }} style={styles.preview} />}

                    {/* Capture / Retake */}
                    {!image ? (
                    <TouchableOpacity style={styles.button} onPress={takePicture}>
                        <Text style={styles.buttonText}>Capture Image</Text>
                    </TouchableOpacity>
                    ) : (
                    <TouchableOpacity
                        style={[styles.button, { backgroundColor: "#999" }]}
                        onPress={() => setImage(null)}
                    >
                        <Text style={styles.buttonText}>Retake</Text>
                    </TouchableOpacity>
                    )}

                    <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
                    <Text style={styles.submitText}>Submit</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={onClose}>
                    <Text style={styles.cancel}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    padding: 16,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A1A2E",
    textAlign: "center",
    marginBottom: 20,
  },

  label: {
    fontSize: 13,
    color: "#8A8FA8",
    marginBottom: 6,
    fontWeight: "500",
  },

  dropdownButton: {
    backgroundColor: "#F7F8FA",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 12,
    paddingVertical: 14,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  dropdownButtonText: {
    fontSize: 14,
    color: "#1A1A2E",
    fontWeight: "500",
  },

  dropdownArrow: {
    fontSize: 12,
    color: "#4F6AF5",
  },

  input: {
    backgroundColor: "#F7F8FA",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    fontSize: 14,
  },

  camera: {
    height: 180,
    borderRadius: 12,
    marginBottom: 12,
  },

  preview: {
    height: 180,
    borderRadius: 12,
    marginBottom: 12,
  },

  button: {
    backgroundColor: "#4F6AF5",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },

  submitBtn: {
    backgroundColor: "#4F6AF5",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 5,
  },

  submitText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },

  cancel: {
    textAlign: "center",
    marginTop: 12,
    color: "#8A8FA8",
    fontSize: 13,
    fontWeight: "500",
  },

  // Picker modal
  pickerOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },

  pickerBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    width: "85%",
    maxHeight: 350,
  },

  pickerTitle: {
    fontWeight: "700",
    fontSize: 16,
    color: "#1A1A2E",
    marginBottom: 10,
    textAlign: "center",
  },

  pickerItem: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
  },

  pickerItemSelected: {
    backgroundColor: "#EEF2FF",
  },

  pickerItemText: {
    fontSize: 14,
    color: "#1A1A2E",
  },

  pickerItemTextSelected: {
    color: "#4F6AF5",
    fontWeight: "600",
  },
});