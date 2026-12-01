import React, { use } from 'react';
import { SafeAreaView, Text, StyleSheet, View } from 'react-native';
import { RouteType } from '../routes/RouteType';
import Input from '../../components/ui/input';
import { AppColors } from '../../theme/appColors';
import Button from '../../components/ui/button';
import { Formik } from 'formik';
import { addNewUserValidation } from '../../utils/validations';
import { addNewUser, getDBconnection } from '../../utils/sqlLite';

type Props = RouteType<'addNewUser'>;

const AddNewUser: React.FC<Props> = ({ navigation, route }) => {
  const handleAddNewUser = async user => {
    const db = await getDBconnection();
    await addNewUser(db, user);
  };
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Formik
          initialValues={{ 
            name: '', 
            surname: '', 
            phone: '', 
            email: '' ,
            location:""
        }}
          onSubmit={values => handleAddNewUser(values)}
          validationSchema={addNewUserValidation}
        >
          {({ handleChange, handleBlur, handleSubmit, values, errors }) => (
            <View>
              <Input
                onChangeText={handleChange('name')}
                value={values.name}
                label="İsim"
                placeholder="İsim giriniz"
                error={errors.name}
              />
              <Input
                onChangeText={handleChange('surname')}
                value={values.surname}
                label="Soyisim"
                placeholder="Soyisim giriniz"
                error={errors.surname}
              />
              <Input
                keyboardType="phone-pad"
                onChangeText={handleChange('phone')}
                value={values.phone}
                label="Telefon"
                placeholder="Telefon giriniz"
                error={errors.phone}
              />
              <Input
                keyboardType="email-address"
                onChangeText={handleChange('email')}
                value={values.email}
                label="Email"
                placeholder="Email giriniz"
                error={errors.email}
              />
                <Input
                onChangeText={handleChange('location')}
                value={values.location}
                label="Şehir"
                placeholder="Şehir giriniz"
                error={errors.location}
              />
              <Button onPress={handleSubmit} title="Ekle" />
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

export default AddNewUser;
