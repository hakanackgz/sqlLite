import React from 'react';
import { SafeAreaView, Text, StyleSheet, View, Pressable, Alert } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { getColorByIndex } from '../../utils/functions';
import { Edit, Edit2, PenTool, Trash } from 'iconsax-react-nativejs';
import { AppColors } from '../../theme/appColors';
import { useNavigation } from '@react-navigation/native';
import { AppRoutes } from '../../utils/routes';
import { deleteNoteById, getDBconnection } from '../../utils/sqlLite';

type Props = RouteType<'noteCard'>;

const NoteCard: React.FC<Props> = ({ note, index }) => {
    const navigation=useNavigation()
      const deleteAction = async () => {
    try {
      const db = await getDBconnection();
      const result = await deleteNoteById(db, note.id);
      console.log("result",result)
    } catch (error) {
      console.log('error', error);
    }
  };
  const handleDeleteNote = async () => {
    Alert.alert(
    `${note.title} Sil ?`,
      'Bu notu silmek istediğinize eminmisiniz ?',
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
  return (
    <View
      style={[styles.container, { backgroundColor: getColorByIndex(index) }]}
    >
      <View>
        <Text style={{ fontSize: 18, fontWeight: '700' }}>{note.title}</Text>
        <Text style={{ fontSize: 16 }}>{note.description}</Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: '600' }}>
          {note.date.toUpperCase()}
        </Text>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Pressable
          onPress={()=>navigation.navigate(AppRoutes.UPDATENOTE,{note:note})}
            style={{
              backgroundColor: AppColors.BLACKPRIMARY,
              borderRadius: 100,
              padding: 8,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Edit2 color="white" size={21} />
          </Pressable>
          <Pressable
          onPress={handleDeleteNote}
            style={{
              backgroundColor: AppColors.BLACKPRIMARY,
              borderRadius: 100,
              padding: 8,
              justifyContent: 'center',
              alignItems: 'center',
              marginHorizontal: 5,
            }}
          >
            <Trash color="white" size={21} />
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    minHeight: 180,
    justifyContent: 'space-between',
  },
});

export default NoteCard;
