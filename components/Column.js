import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';

const Column = ({ children, style, flexSize = 1, minHorizontal = 667 }) => {
  const { width } = useWindowDimensions();
  const isHorizontal = width >= minHorizontal;

  return (
    <View style={[
      styles.column, 
      isHorizontal ? { flex: flexSize } : { width: '100%' }, 
      style
    ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  column: {
    padding: 10,
  },
});

export default Column;