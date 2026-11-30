import { Image, Pressable, StyleSheet, View } from 'react-native';
import * as Linking from 'expo-linking';
import theme from '../theme';
import Text from './Text';

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    padding: 15,
  },
  headerRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 4,
    marginRight: 16,
  },
  infoColumn: {
    flex: 1,
    gap: 6,
  },
  languageBadge: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
  },
  githubButton: {
    marginTop: 15,
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    paddingVertical: 14,
    alignItems: 'center',
  },
});

export const formatCount = (count) => {
  if (count < 1000) {
    return String(count);
  }
  return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`;
};

const RepositoryStat = ({ label, count }) => (
  <View style={styles.statItem}>
    <Text fontWeight="bold">{formatCount(count)}</Text>
    <Text color="textSecondary">{label}</Text>
  </View>
);

const RepositoryItem = ({ item, showGithubButton = false }) => {
  const handleOpenGithub = () => {
    if (item.url) {
      Linking.openURL(item.url);
    }
  };

  return (
    <View testID="repositoryItem" style={styles.card}>
      <View style={styles.headerRow}>
        <Image style={styles.avatar} source={{ uri: item.ownerAvatarUrl }} />
        <View style={styles.infoColumn}>
          <Text fontSize="subheading" fontWeight="bold">
            {item.fullName}
          </Text>
          <Text color="textSecondary">{item.description}</Text>
          <View style={styles.languageBadge}>
            <Text color="white">{item.language}</Text>
          </View>
        </View>
      </View>

      <View style={styles.statsRow}>
        <RepositoryStat label="Stars" count={item.stargazersCount} />
        <RepositoryStat label="Forks" count={item.forksCount} />
        <RepositoryStat label="Reviews" count={item.reviewCount} />
        <RepositoryStat label="Rating" count={item.ratingAverage} />
      </View>

      {showGithubButton && (
        <Pressable style={styles.githubButton} onPress={handleOpenGithub}>
          <Text color="white" fontWeight="bold">
            Open in GitHub
          </Text>
        </Pressable>
      )}
    </View>
  );
};

export default RepositoryItem;
