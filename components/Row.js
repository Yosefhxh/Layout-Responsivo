import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';

const Row = ({ children, style, breakAt = 768 }) => {
  const { width } = useWindowDimensions();
  
  // Si el ancho es mayor al punto de quiebre (Tablet/Desktop), usamos 'row'
  const isHorizontal = width >= breakAt;

  return (
    <View style={[
      styles.row, 
      { flexDirection: isHorizontal ? 'row' : 'column' }, 
      style
    ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    width: '100%',
    flexWrap: 'wrap',
  },
});

export default Row;