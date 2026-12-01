import { useState } from 'react';
import {
  FlatList,
  Pressable,
  TextInput,
  View,
  StyleSheet,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigate } from 'react-router-native';
import { useDebounce } from 'use-debounce';
import useRepositories from '../hooks/useRepositories';
import theme from '../theme';
import RepositoryItem from './RepositoryItem';
import Text from './Text';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  headerContainer: {
    padding: 12,
    gap: 10,
  },
  searchWrapper: {
    backgroundColor: theme.colors.white,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#c8ccd0',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: theme.fontSizes.body,
    fontFamily: theme.fonts.main,
    color: theme.colors.textPrimary,
  },
  clearButton: {
    paddingLeft: 8,
    paddingVertical: 4,
  },
  pickerWrapper: {
    backgroundColor: theme.colors.white,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#c8ccd0',
    overflow: 'hidden',
  },
  picker: {
    height: 48,
    color: theme.colors.textPrimary,
  },
});

const ORDER_VARIABLES = {
  latest: { orderBy: 'CREATED_AT', orderDirection: 'DESC' },
  highest: { orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' },
  lowest: { orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' },
};

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryListHeader = ({
  searchQuery,
  onSearchChange,
  selectedOrder,
  onOrderChange,
}) => (
  <View style={styles.headerContainer}>
    {onSearchChange && (
      <View style={styles.searchWrapper}>
        <TextInput
          style={styles.searchInput}
          placeholder="Filter repositories..."
          placeholderTextColor={theme.colors.textSecondary}
          autoCapitalize="none"
          value={searchQuery}
          onChangeText={onSearchChange}
        />
        {Boolean(searchQuery) && (
          <Pressable
            style={styles.clearButton}
            onPress={() => onSearchChange('')}
          >
            <Text color="textSecondary" fontWeight="bold">
              ✕
            </Text>
          </Pressable>
        )}
      </View>
    )}
    {onOrderChange && (
      <View style={styles.pickerWrapper}>
        <Picker
          style={styles.picker}
          selectedValue={selectedOrder}
          onValueChange={onOrderChange}
        >
          <Picker.Item label="Latest repositories" value="latest" />
          <Picker.Item label="Highest rated repositories" value="highest" />
          <Picker.Item label="Lowest rated repositories" value="lowest" />
        </Picker>
      </View>
    )}
  </View>
);

export const RepositoryListContainer = ({
  repositories,
  onEndReached,
  searchQuery = '',
  onSearchChange,
  selectedOrder = 'latest',
  onOrderChange,
  onRepositoryPress,
}) => {
  const repositoryNodes = repositories
    ? repositories.edges.map((edge) => edge.node)
    : [];

  const hasHeader = Boolean(onSearchChange || onOrderChange);

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={
        hasHeader ? (
          <RepositoryListHeader
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            selectedOrder={selectedOrder}
            onOrderChange={onOrderChange}
          />
        ) : null
      }
      renderItem={({ item }) => (
        <Pressable onPress={() => onRepositoryPress?.(item.id)}>
          <RepositoryItem item={item} />
        </Pressable>
      )}
      keyExtractor={(item) => item.id}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
    />
  );
};

const RepositoryList = () => {
  const [selectedOrder, setSelectedOrder] = useState('latest');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery] = useDebounce(searchQuery, 500);
  const { repositories, fetchMore } = useRepositories({
    first: 8,
    ...ORDER_VARIABLES[selectedOrder],
    searchKeyword: debouncedSearchQuery,
  });
  const navigate = useNavigate();

  return (
    <RepositoryListContainer
      repositories={repositories}
      onEndReached={fetchMore}
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      selectedOrder={selectedOrder}
      onOrderChange={setSelectedOrder}
      onRepositoryPress={(id) => navigate(`/repositories/${id}`)}
    />
  );
};

export default RepositoryList;
