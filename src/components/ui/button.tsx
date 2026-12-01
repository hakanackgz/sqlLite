import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { ButtonProps } from '../../models/ui/buttonProps';
import { AppColors } from '../../theme/appColors';
const Button: React.FC<ButtonProps> = (props) => {
    const { title }=props
  return (
    <TouchableOpacity {...props} style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor:AppColors.BLACKPRIMARY,
    padding:10,
    margin:10,
    borderRadius:8,
    paddingVertical:15
  },
  title:{
    color:AppColors.WHITE,
    fontSize:18,
    fontWeight:"500"
  }
});

export default Button;
