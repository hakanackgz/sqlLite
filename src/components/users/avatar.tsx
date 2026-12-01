import React from 'react';
import { SafeAreaView, Text, StyleSheet, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { AppColors } from '../../theme/appColors';
import { getInitials } from '../../utils/functions';

type Props = RouteType<'avatar'>;

const Avatar: React.FC<Props> = ({ user, size = 'medium' }) => {
  return (
    <View
      style={[
        styles.container,
        {
          width: size == 'medium' ? 55 : 100,
          height: size == 'medium' ? 55 : 100,
        },
      ]}
    >
      <Text style={{ fontSize: size == 'medium' ? 21 : 35 }}>
        {' '}
        {getInitials(user.name, user.surname)}{' '}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: AppColors.DIMGRAY,
    borderRadius: 100,
    padding: 5,
  },
});

export default Avatar;
