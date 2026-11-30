import { StyleSheet } from 'react-native';
import { Link } from 'react-router-native';
import Text from './Text';

const styles = StyleSheet.create({
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
});

const AppBarTab = ({ to, children }) => {
  return (
    <Link to={to} style={styles.tab} underlayColor="rgba(255, 255, 255, 0.08)">
      <Text color="white" fontSize="subheading" fontWeight="bold">
        {children}
      </Text>
    </Link>
  );
};

export default AppBarTab;
