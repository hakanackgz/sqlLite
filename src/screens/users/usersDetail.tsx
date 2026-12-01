import React, { useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  ScrollView,
  View,
  SafeAreaView,
  Text,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {
  ArrowRight2,
  Call,
  Edit,
  Location,
  Sms,
  Star1,
  Trash,
  Whatsapp,
} from 'iconsax-react-nativejs';
import { AppRoutes } from '../../utils/routes';
import { AppColors } from '../../theme/appColors';
import Avatar from '../../components/users/avatar';
import {
  deleteUserById,
  getDBconnection,
  getUserById,
} from '../../utils/sqlLite';
import { getFullName } from '../../utils/functions';

const UserDetail: React.FC = ({ navigation, route }) => {
  const [userData, setUserData] = useState({});
  const userId = route.params.userId;
  const getUserDetailInfo = async () => {
    try {
      const db = await getDBconnection();
      const data = await getUserById(db, userId);
      setUserData(data);
    } catch (error) {}
  };
  useEffect(() => {
    getUserDetailInfo();
  }, []);

  const deleteAction = async () => {
    try {
      const db = await getDBconnection();
      const result = await deleteUserById(db, userId);
      console.log("result",result)
    } catch (error) {
      console.log('error', error);
    }
  };
  const handleDeleteUser = async () => {
    Alert.alert(
      'Kişi Sil?',
      'Bu kullanıcıyı silmek istediğinize eminmisiniz ?',
      [
        {
          text: 'Vageç',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        {
          text: 'Sil',
          onPress: () => deleteAction(),
          style: 'destructive',
        },
      ],
    );
  };
  const buttonMenus = [
    {
      id: 0,
      icon: <Sms size={25} color={AppColors.GREEN02} />,
    },
    {
      id: 1,
      icon: <Call size={25} color={AppColors.GREEN02} />,
    },
    {
      id: 2,
      icon: <Trash size={25} color={AppColors.GREEN02} />,
      onPress: () => handleDeleteUser(),
    },
    {
      id: 3,
      icon: <Edit size={25} color={AppColors.GREEN02} />,
      onPress: () =>
        navigation.navigate(AppRoutes.UPDATEUSER, { user: userData }),
    },
  ];
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={{ backgroundColor: AppColors.WHITE, height: 250 }}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              paddingVertical: 10,
            }}
          >
            <Avatar user={userData} size="large" />
            <Text
              style={{
                color: AppColors.BLACKPRIMARY,
                fontSize: 21,
                fontWeight: '800',
                marginVertical: 10,
              }}
            >
              {getFullName(userData?.name, userData?.surname)}
            </Text>
            <Text
              style={{
                color: AppColors.BLACKPRIMARY,
                fontSize: 14,
                fontWeight: '400',
              }}
            >
              {userData?.location}
            </Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-evenly',
              marginTop: 20,
            }}
          >
            {buttonMenus.map(item => (
              <TouchableOpacity
                onPress={item.onPress}
                style={{
                  borderWidth: 1,
                  padding: 10,
                  borderRadius: 100,
                  borderColor: AppColors.GREEN02,
                }}
                key={item.id}
              >
                {item.icon}
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View
          style={{
            padding: 10,
            marginBottom: 100,
            backgroundColor: AppColors.WHITE,
          }}
        >
          <View
            style={{
              borderBottomWidth: 1,
              borderColor: AppColors.DIMGRAY,
              paddingVertical: 10,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: '500' }}>E-Posta</Text>
            <View style={{ flexDirection: 'row', marginVertical: 15 }}>
              <Sms size={25} variant="Bold" color={AppColors.GREEN02} />
              <View style={{ marginLeft: 10 }}>
                <Text>Kişisel:{userData?.email}</Text>
              </View>
            </View>
          </View>
          <View
            style={{
              borderBottomWidth: 1,
              borderColor: AppColors.DIMGRAY,
              paddingVertical: 10,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: '500' }}>
              Telefon Numarası
            </Text>
            <View style={{ flexDirection: 'row', marginVertical: 15 }}>
              <Call size={25} variant="Bold" color={AppColors.GREEN02} />
              <View style={{ marginLeft: 10 }}>
                <Text>Cep:{userData?.phone}</Text>
              </View>
            </View>
          </View>
          <View
            style={{
              borderBottomWidth: 1,
              borderColor: AppColors.DIMGRAY,
              paddingVertical: 10,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: '500' }}>Adres</Text>
            <View style={{ flexDirection: 'row', marginVertical: 15 }}>
              <Location size={25} variant="Bold" color={AppColors.GREEN02} />
              <View style={{ marginLeft: 10 }}>
                <Text>Şehir: {userData?.location}</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: AppColors.WHITE },
});

export default UserDetail;
