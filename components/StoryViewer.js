import { useState, useEffect, useRef } from 'react';
import {
    StyleSheet,
    View,
    Image,
    TouchableOpacity,
    Modal,
    ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 

const STORY_DURATION = 5000; // 5 seconds

export default function StoryViewer({ stories, initialIndex, onClose }) {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [isLoading, setIsLoading] = useState(true);
    const timerRef = useRef(null);

    const currentStory = stories[currentIndex];

    // --- Story Navigation Logic ---
    const goToNextStory = () => {
        if (currentIndex < stories.length - 1) {
            setCurrentIndex(currentIndex + 1);
            setIsLoading(true); // Reset loading for next story
        } else {
            onClose(); // End of stories, close viewer
        }
    };

    const goToPreviousStory = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
            setIsLoading(true); // Reset loading for previous story
        }
    };

    // --- Auto-advance Timer ---
    useEffect(() => {
        if (!isLoading) {
            timerRef.current = setTimeout(() => {
                goToNextStory();
            }, STORY_DURATION);
        }

        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
        };
    }, [currentIndex, isLoading]); // Re-run timer when story changes or loading state changes

    const handleImageLoad = () => {
        setIsLoading(false);
    };

    return (
        <Modal
            visible={true}
            transparent={false}
            animationType="fade"
            onRequestClose={onClose} 
        >
            <View style={styles.container}>
                {/* Close Button */}
                <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                    <Ionicons name="close" size={30} color="white" />
                </TouchableOpacity>

                {/* Loading Indicator */}
                {isLoading && (
                    <View style={styles.loadingOverlay}>
                        <ActivityIndicator size="large" color="#fff" />
                    </View>
                )}

                {/* Story Image */}
                {currentStory && (
                    <Image
                        source={currentStory.image}
                        style={styles.storyImage}
                        onLoad={handleImageLoad}
                        resizeMode="contain"
                    />
                )}

                {/* Navigation Overlays (Left and Right) */}
                <View style={styles.navigationContainer}>
                    <TouchableOpacity
                        style={styles.leftTapArea}
                        activeOpacity={0.0} 
                        onPress={goToPreviousStory}
                    />
                    <TouchableOpacity
                        style={styles.rightTapArea}
                        activeOpacity={0.0} 
                        onPress={goToNextStory}
                    />
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeButton: {
        position: 'absolute',
        top: 40,
        left: 20,
        zIndex: 2, 
        padding: 5,
    },
    storyImage: {
        width: '100%',
        height: '100%',
        zIndex: 0,
    },
    loadingOverlay: {
        position: 'absolute',
        ...StyleSheet.absoluteFillObject, 
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1,
    },
    navigationContainer: {
        ...StyleSheet.absoluteFillObject,
        flexDirection: 'row',
        zIndex: 1, 
    },
    leftTapArea: {
        flex: 1,
    },
    rightTapArea: {
        flex: 2, 
    }
});