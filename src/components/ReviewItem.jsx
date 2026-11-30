import { StyleSheet, View } from 'react-native';
import { format } from 'date-fns';
import theme from '../theme';
import Text from './Text';

const RATING_SIZE = 44;

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    padding: 15,
  },
  topRow: {
    flexDirection: 'row',
  },
  ratingBadge: {
    width: RATING_SIZE,
    height: RATING_SIZE,
    borderRadius: RATING_SIZE / 2,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  contentColumn: {
    flex: 1,
    gap: 4,
  },
  reviewText: {
    marginTop: 4,
  },
});

const ReviewItem = ({ review, title, children }) => {
  const headerTitle = title ?? review.user?.username ?? '';
  const formattedDate = format(new Date(review.createdAt), 'dd MMM yyyy');

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.ratingBadge}>
          <Text color="primary" fontWeight="bold" fontSize="subheading">
            {review.rating}
          </Text>
        </View>
        <View style={styles.contentColumn}>
          <Text fontWeight="bold" fontSize="subheading">
            {headerTitle}
          </Text>
          <Text color="textSecondary">{formattedDate}</Text>
          {Boolean(review.text) && (
            <Text style={styles.reviewText}>{review.text}</Text>
          )}
        </View>
      </View>
      {children}
    </View>
  );
};

export default ReviewItem;
