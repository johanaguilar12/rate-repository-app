import { Alert, FlatList, Platform, Pressable, StyleSheet, View } from 'react-native';
import { useMutation, useQuery } from '@apollo/client/react';
import { useNavigate } from 'react-router-native';
import { DELETE_REVIEW } from '../graphql/mutations';
import { ME } from '../graphql/queries';
import theme from '../theme';
import ReviewItem from './ReviewItem';
import Text from './Text';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 15,
  },
  actionButton: {
    flex: 1,
    borderRadius: 4,
    paddingVertical: 14,
    alignItems: 'center',
  },
  viewButton: {
    backgroundColor: theme.colors.primary,
  },
  deleteButton: {
    backgroundColor: theme.colors.error,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const MyReviews = () => {
  const { data, refetch } = useQuery(ME, {
    variables: { includeReviews: true },
    fetchPolicy: 'cache-and-network',
  });
  const [deleteReview] = useMutation(DELETE_REVIEW);
  const navigate = useNavigate();

  const performDelete = async (reviewId) => {
    try {
      await deleteReview({ variables: { id: reviewId } });
      await refetch();
    } catch (e) {
      console.log(e);
    }
  };

  const handleDeletePress = (reviewId) => {
    if (Platform.OS === 'web') {
      if (window.confirm('Are you sure you want to delete this review?')) {
        performDelete(reviewId);
      }
      return;
    }

    Alert.alert(
      'Delete review',
      'Are you sure you want to delete this review?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => performDelete(reviewId),
        },
      ]
    );
  };

  const reviews = data?.me?.reviews
    ? data.me.reviews.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      data={reviews}
      renderItem={({ item }) => (
        <ReviewItem review={item} title={item.repository?.fullName}>
          <View style={styles.actionsRow}>
            <Pressable
              style={[styles.actionButton, styles.viewButton]}
              onPress={() => navigate(`/repositories/${item.repository?.id}`)}
            >
              <Text color="white" fontWeight="bold">
                View repository
              </Text>
            </Pressable>
            <Pressable
              style={[styles.actionButton, styles.deleteButton]}
              onPress={() => handleDeletePress(item.id)}
            >
              <Text color="white" fontWeight="bold">
                Delete review
              </Text>
            </Pressable>
          </View>
        </ReviewItem>
      )}
      keyExtractor={({ id }) => id}
      ItemSeparatorComponent={ItemSeparator}
    />
  );
};

export default MyReviews;
