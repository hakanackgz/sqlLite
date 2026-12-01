import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../screens/home';
import { AppRoutes } from '../utils/routes';
import Users from '../screens/users';
import Notes from '../screens/notes';
import AddNewUser from '../screens/users/addNewUser';
import UserDetail from '../screens/users/usersDetail';
import UpdateUser from '../screens/users/updateUser';
import AddNewNote from '../screens/notes/addNewNote';
import UpdateNote from '../screens/notes/updateNote';
const Stack = createNativeStackNavigator();

const RootNavigator: React.FC= () => {
    return (
       <Stack.Navigator
       screenOptions={{
        headerBackButtonMenuEnabled:false,
        headerBackTitle:"Geri "
       }}
       >
      <Stack.Screen name={AppRoutes.HOME} component={Home} />
      <Stack.Screen name={AppRoutes.NOTES} component={Notes} />
      <Stack.Screen name={AppRoutes.USERS} component={Users} />
      <Stack.Screen name={AppRoutes.ADDNEWUSER} component={AddNewUser} />
      <Stack.Screen name={AppRoutes.USERDETAIL} component={UserDetail} />
      <Stack.Screen name={AppRoutes.UPDATEUSER} component={UpdateUser} />
      <Stack.Screen name={AppRoutes.ADDNEWNOTE} component={AddNewNote} />
      <Stack.Screen name={AppRoutes.UPDATENOTE} component={UpdateNote} />
    </Stack.Navigator>
    )
}

export default RootNavigator
