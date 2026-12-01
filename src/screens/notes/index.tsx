import React, { useEffect, useState } from 'react';
import { SafeAreaView, Text, StyleSheet, FlatList, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { getDBconnection, getNotes } from '../../utils/sqlLite';
import FloatActionButton from '../../components/ui/floatActionButton';
import { AppRoutes } from '../../utils/routes';
import NoteCard from '../../components/notes/noteCard';

type Props = RouteType<'index'>;

const Notes: React.FC<Props> = ({ navigation, route }) => {
  const [notes, setNotes] = useState([]);

  const loadNotes = async () => {
    const db = await getDBconnection();
    const results = await getNotes(db);
    console.log('Notes', results);
    setNotes(results);
  };

  useEffect(() => {
    loadNotes();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        ListEmptyComponent={<Text>Henüz Not Eklenmedi !</Text>}
        data={notes}
        renderItem={({ item,index }) => <NoteCard note={item} index={index}/>}
      />
      <FloatActionButton
      onPress={()=>navigation.navigate(AppRoutes.ADDNEWNOTE)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
});

export default Notes;
