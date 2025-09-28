import { useState } from 'react';
import { StyleSheet, SafeAreaView } from 'react-native';
import { STORIES } from './data/stories';
import StoriesList from './components/StoriesList';
import StoryViewer from './components/StoryViewer';

export default function App() {
    const [isViewerOpen, setIsViewerOpen] = useState(false);
    const [currentStoryIndex, setCurrentStoryIndex] = useState(0);

    const openStoryViewer = (index) => {
        setCurrentStoryIndex(index);
        setIsViewerOpen(true);
    };

    const closeStoryViewer = () => {
        setIsViewerOpen(false);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StoriesList
                stories={STORIES}
                onStoryPress={openStoryViewer}
            />

            {isViewerOpen && (
                <StoryViewer
                    stories={STORIES}
                    initialIndex={currentStoryIndex}
                    onClose={closeStoryViewer}
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 30, 
    },
    header: {
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
});