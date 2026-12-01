import React, { useEffect } from 'react';
import { SafeAreaView, Text, StyleSheet, View } from 'react-native';
import Button from '../../components/ui/button';
import { AppRoutes } from '../../utils/routes';
import { createNotesTable, createUserTable, getDBconnection } from '../../utils/sqlLite';

const Home: React.FC = ({ navigation }) => {
  const initDB = async () => {
    try {
      const db = await getDBconnection();
      await createUserTable(db);
      await createNotesTable(db)
    } catch (error) {
      console.log("error",error);
    }
  };
  useEffect(() => {
    initDB();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Button
          onPress={() => navigation.navigate(AppRoutes.NOTES)}
          title="Notlar"
        />
        <Button
          onPress={() => navigation.navigate(AppRoutes.USERS)}
          title="Kullanıcılar"
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default Home;
