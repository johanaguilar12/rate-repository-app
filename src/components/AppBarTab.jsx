import { Pressable, StyleSheet } from 'react-native';
import Text from './Text';

const styles = StyleSheet.create({
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
});

const AppBarTab = ({ children, onPress }) => {
  return (
    <Pressable style={styles.tab} onPress={onPress}>
      <Text color="white" fontSize="subheading" fontWeight="bold">
        {children}
      </Text>
    </Pressable>
  );
};

export default AppBarTab;
