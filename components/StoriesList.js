import {
    StyleSheet,
    FlatList,
    TouchableOpacity,
    Image,
    Text,
    View
} from 'react-native';

const StoryListItem = ({ story, onPress }) => (
    <TouchableOpacity style={styles.storyItem} onPress={onPress}>
        <View style={styles.thumbnailBorder}>
            <Image source={story.image} style={styles.thumbnail} />
        </View>
        <Text style={styles.username}>{story.user}</Text>
    </TouchableOpacity>
);

export default function StoriesList({ stories, onStoryPress }) {
    return (
        <View style={styles.listContainer}>
            <FlatList
                data={stories}
                renderItem={({ item, index }) => (
                    <StoryListItem
                        story={item}
                        onPress={() => onStoryPress(index)}
                    />
                )}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.flatListContent}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    listContainer: {
        height: 100, 
        marginBottom: 10,
    },
    flatListContent: {
        paddingHorizontal: 10,
    },
    storyItem: {
        alignItems: 'center',
        marginHorizontal: 8,
    },
    thumbnailBorder: {
        width: 66,
        height: 66,
        borderRadius: 33,
        borderWidth: 2,
        borderColor: '#E1306C', 
        justifyContent: 'center',
        alignItems: 'center',
    },
    thumbnail: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 2,
        borderColor: '#fff', 
        backgroundColor: '#eee', 
    },
    username: {
        fontSize: 12,
        marginTop: 4,
    },
});