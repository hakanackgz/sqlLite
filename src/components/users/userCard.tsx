import React from 'react';
import { Pressable, Text, StyleSheet, View, Image } from 'react-native';
import { ArrowRight2, Call, Link1, Location, User } from 'iconsax-react-nativejs';
import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '../../utils/routes';
import { AppColors } from '../../theme/appColors';
import Avatar from './avatar';
import { getFullName } from '../../utils/functions';

const UserCard: React.FC= ({ user }) => {
  const navigation = useNavigation();
  return (
    <Pressable
      onPress={() =>
        navigation.navigate(AppRoutes.USERDETAIL, {
          userId: user.id,
        })
      }
      style={styles.container}
    >
      <View style={{ flexDirection: 'row' }}>
        <View
          style={{ flex: 1, justifyContent: 'center' }}
        >
         <Avatar user={user}/>
        </View>
        <View style={{ flex: 4 }}>
          <Text
            style={{ fontSize: 18, fontWeight: '800', color: AppColors.BLACK }}
          >
            {getFullName(user.name,user.surname)}
          </Text>
          <Text style={{ fontSize: 16, color: AppColors.DARKRAY }}>
            {user.email}
          </Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', marginVertical: 10 }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
          }}
        >
          <Call variant="Bold" color={AppColors.GREEN02} />
          <Text style={{ marginLeft: 10 }}>{user.phone}</Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
          }}
        >
          <Location variant="Bold" color={AppColors.GREEN02} />
          <Text style={{ marginLeft: 10 }}>{user.location}</Text>
        </View>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          marginVertical: 10,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <User variant="Bold" color={AppColors.GREEN02} size={20} />
          <Text style={{ marginLeft: 5, color: AppColors.GREEN02 }}>
            Got to User Details
          </Text>
        </View>
        <ArrowRight2 />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.WHITE,
    marginVertical: 3,
    padding: 10,
  },
});

export default UserCard;
