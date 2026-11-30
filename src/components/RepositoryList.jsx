import { useState } from 'react';
import { FlatList, Pressable, View, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigate } from 'react-router-native';
import useRepositories from '../hooks/useRepositories';
import theme from '../theme';
import RepositoryItem from './RepositoryItem';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  headerContainer: {
    padding: 12,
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

const RepositoryOrderPicker = ({ selectedOrder, onOrderChange }) => (
  <View style={styles.headerContainer}>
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
  </View>
);

export const RepositoryListContainer = ({
  repositories,
  selectedOrder = 'latest',
  onOrderChange,
  onRepositoryPress,
}) => {
  const repositoryNodes = repositories
    ? repositories.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={
        onOrderChange ? (
          <RepositoryOrderPicker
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
    />
  );
};

const RepositoryList = () => {
  const [selectedOrder, setSelectedOrder] = useState('latest');
  const { repositories } = useRepositories(ORDER_VARIABLES[selectedOrder]);
  const navigate = useNavigate();

  return (
    <RepositoryListContainer
      repositories={repositories}
      selectedOrder={selectedOrder}
      onOrderChange={setSelectedOrder}
      onRepositoryPress={(id) => navigate(`/repositories/${id}`)}
    />
  );
};

export default RepositoryList;
