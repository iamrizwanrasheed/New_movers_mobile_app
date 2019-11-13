import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 60,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderRightWidth: 1,
    paddingLeft: 8,
    borderColor: '#ccc',
    marginRight: -1,
    
  },
  columns: {
    flex: 1,
    flexDirection: 'row',
  },
  column: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#ccc',
    borderBottomWidth: 1,
    borderTopWidth: 1,
  },
  text: {
    color: '#444',
    fontWeight: '600',
  },
});

export default styles;
