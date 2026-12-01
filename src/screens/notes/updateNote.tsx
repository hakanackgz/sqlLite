import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import Input from '../../components/ui/input';
import { AppColors } from '../../theme/appColors';
import Button from '../../components/ui/button';
import { Formik } from 'formik';
import { addNewNoteValidation } from '../../utils/validations';
import {addNewNote, getDBconnection, updateNoteById } from '../../utils/sqlLite';

const UpdateNote: React.FC<Props> = ({ navigation, route }) => {
  const note=route.params.note
  const handleUpdateNote = async note => {
    const db = await getDBconnection();
    await updateNoteById(db, note);
  };
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Formik
          initialValues={{
            id:note.id,
            title: note.title, 
            description: note.description, 
            date: note.date, 
            type: note.type,
        }}
          onSubmit={values => handleUpdateNote(values)}
          validationSchema={addNewNoteValidation}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors }) => (
            <View>
              <Input
                onChangeText={handleChange('title')}
                value={values.title}
                label="Başlık"
                placeholder="Başlık giriniz"
                error={errors.title}
              />
              <Input
                onChangeText={handleChange('description')}
                value={values.description}
                label="Açıklama"
                placeholder="Açıklama giriniz"
                error={errors.description}
              />
              <Input
                onChangeText={handleChange('date')}
                value={values.date}
                label="Tarih"
                placeholder="Tarih giriniz"
                error={errors.date}
              />
              <Input
                onChangeText={handleChange('type')}
                value={values.type}
                label="Tipi"
                placeholder="Tipi giriniz"
                error={errors.type}
              />
              <Button onPress={handleSubmit} title="Güncelle" />
            </View>
          )}
        </Formik>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.WHITE,
  },
});

export default UpdateNote;
