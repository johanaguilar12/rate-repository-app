import { Pressable, StyleSheet } from 'react-native';
import { Link } from 'react-router-native';
import Text from './Text';

const styles = StyleSheet.create({
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
});

const TabLabel = ({ children }) => (
  <Text color="white" fontSize="subheading" fontWeight="bold">
    {children}
  </Text>
);

const AppBarTab = ({ to, onPress, children }) => {
  if (onPress) {
    return (
      <Pressable style={styles.tab} onPress={onPress}>
        <TabLabel>{children}</TabLabel>
      </Pressable>
    );
  }

  return (
    <Link to={to} style={styles.tab} underlayColor="rgba(255, 255, 255, 0.08)">
      <TabLabel>{children}</TabLabel>
    </Link>
  );
};

export default AppBarTab;
