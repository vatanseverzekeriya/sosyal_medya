import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useAuth } from '../context/AuthContext';

// Örnek post verileri (gerçek uygulamada Firebase'den gelecek)
const SAMPLE_POSTS = [
  {
    id: '1',
    user: {
      username: 'johndoe',
      photoURL: 'https://via.placeholder.com/50',
    },
    imageURL: 'https://via.placeholder.com/400',
    caption: 'Beautiful sunset! 🌅',
    likes: 142,
    comments: 23,
    timestamp: '2 hours ago',
  },
  {
    id: '2',
    user: {
      username: 'janedoe',
      photoURL: 'https://via.placeholder.com/50',
    },
    imageURL: 'https://via.placeholder.com/400',
    caption: 'Coffee time ☕',
    likes: 89,
    comments: 12,
    timestamp: '5 hours ago',
  },
];

export default function HomeScreen() {
  const { user } = useAuth();

  const renderPost = ({ item }) => (
    <View style={styles.postContainer}>
      {/* Post Header */}
      <View style={styles.postHeader}>
        <View style={styles.userInfo}>
          <Image source={{ uri: item.user.photoURL }} style={styles.avatar} />
          <Text style={styles.username}>{item.user.username}</Text>
        </View>
        <TouchableOpacity>
          <Text style={styles.moreIcon}>⋯</Text>
        </TouchableOpacity>
      </View>

      {/* Post Image */}
      <Image source={{ uri: item.imageURL }} style={styles.postImage} />

      {/* Post Actions */}
      <View style={styles.actionsContainer}>
        <View style={styles.leftActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>♡</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>💬</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>📤</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity>
          <Text style={styles.actionIcon}>🔖</Text>
        </TouchableOpacity>
      </View>

      {/* Post Info */}
      <View style={styles.postInfo}>
        <Text style={styles.likes}>{item.likes} likes</Text>
        <Text style={styles.caption}>
          <Text style={styles.captionUsername}>{item.user.username} </Text>
          {item.caption}
        </Text>
        {item.comments > 0 && (
          <TouchableOpacity>
            <Text style={styles.viewComments}>
              View all {item.comments} comments
            </Text>
          </TouchableOpacity>
        )}
        <Text style={styles.timestamp}>{item.timestamp}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Z</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIcon}>
            <Text style={styles.headerIconText}>♡</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Text style={styles.headerIconText}>📨</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Posts Feed */}
      <FlatList
        data={SAMPLE_POSTS}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No posts yet</Text>
            <Text style={styles.emptySubtext}>
              Follow people to see their posts here
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#333',
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  headerIcon: {
    marginLeft: 15,
  },
  headerIconText: {
    fontSize: 24,
    color: '#fff',
  },
  postContainer: {
    marginBottom: 20,
  },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  username: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  moreIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  postImage: {
    width: '100%',
    height: 400,
    backgroundColor: '#1a1a1a',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  leftActions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginRight: 15,
  },
  actionIcon: {
    fontSize: 24,
    color: '#fff',
  },
  postInfo: {
    paddingHorizontal: 10,
  },
  likes: {
    color: '#fff',
    fontWeight: '600',
    marginBottom: 5,
  },
  caption: {
    color: '#fff',
    marginBottom: 5,
  },
  captionUsername: {
    fontWeight: '600',
  },
  viewComments: {
    color: '#999',
    marginBottom: 5,
  },
  timestamp: {
    color: '#999',
    fontSize: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
  },
  emptySubtext: {
    color: '#999',
    fontSize: 14,
  },
});
