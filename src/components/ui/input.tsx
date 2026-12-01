import React from 'react';
import { TextInput, Text, StyleSheet, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { AppColors } from '../../theme/appColors';

type Props = RouteType<'input'>;

const Input: React.FC<Props> = props => {
  const { label ,error} = props;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput {...props} style={styles.input} />
      <Text style={styles.error}>{error}</Text>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 10,
  },
  input: {
    backgroundColor: AppColors.DIMGRAY,
    fontSize: 16,
    padding: 10,
    borderRadius: 5,
    paddingVertical:15
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight:"600",
    color:AppColors.BLACKPRIMARY
  },
  error:{
    color:AppColors.RED
  }
});

export default Input;
