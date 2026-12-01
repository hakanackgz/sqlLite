import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Add } from 'iconsax-react-nativejs';
import { AppColors } from '../../theme/appColors';

const FloatActionButton: React.FC = props => {
  return (
    <TouchableOpacity {...props} activeOpacity={0.5} style={styles.container}>
      <Add size={50} color={AppColors.WHITE} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 50,
    right: 20,
    backgroundColor: AppColors.GREEN02,
    borderRadius: 100,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,

    elevation: 1,
  },
});

export default FloatActionButton;
