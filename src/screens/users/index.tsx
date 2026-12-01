import React, { useEffect,useState } from 'react';
import { SafeAreaView, Text, StyleSheet, View, FlatList } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { getDBconnection, getUsers } from '../../utils/sqlLite';
import FloatActionButton from '../../components/ui/floatActionButton';
import { AppRoutes } from '../../utils/routes';
import UserCard from '../../components/users/userCard';

type Props = RouteType<'index'>;

const Users: React.FC<Props> = ({ navigation, route }) => {
    const [users,setUsers]=useState([])
  const loadUsers = async () => {
    const db = await getDBconnection();
    const users = await getUsers(db);
    setUsers(users)
  };
  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <View style={styles.container}>
        <FlatList
        ListEmptyComponent={<Text>Henüz Kullanıcı Eklenmedi !</Text>}
        data={users}
        renderItem={({item})=><UserCard user={item}/>}
        />
        <FloatActionButton
        onPress={()=>navigation.navigate(AppRoutes.ADDNEWUSER)}
        />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding:10
  },
});

export default Users;
