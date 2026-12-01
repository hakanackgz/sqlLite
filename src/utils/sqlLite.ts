import SQLite from 'react-native-sqlite-storage';
import { User } from '../models/data/usersState';
import { Alert } from 'react-native';
import { Note } from '../models/data/notesState';
SQLite.enablePromise(true);

const getDBconnection = async () => {
  return SQLite.openDatabase(
    {
      name: 'example.db',
      location: 'default',
    },
    () => {
      console.log('Veri tabanı açıldı');
    },
    error => {
      console.log('veri tabanı hatası', error);
    },
  );
};
const createUserTable = async (db: any) => {
  await db.executeSql(
    `CREATE TABLE IF NOT EXISTS Users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            surname TEXT,
            phone INTEGER,
            email TEXT,
            location TEXT
                )
                `,
  );
};

const getUsers = async (db: any) => {
  try {
    const result = await db.executeSql(`SELECT * FROM Users`);
    const users: any = [];
    result.forEach((result: any) => {
      for (let i = 0; i < result.rows.length; i++) {
        users.push(result.rows.item(i));
      }
    });
    return users;
  } catch (error) {
    console.log('❌ Error Users:', error);
  }
};
const getUserById = async (db: any, id: number) => {
  try {
    const result = await db.executeSql('SELECT * FROM Users WHERE id=?', [id]);
    if (result[0].rows.length > 0) return result[0].rows.item(0);
  } catch (error) {
    console.log('user error', error);
  }
};
const addNewUser = async (db: any, user: User) => {
  try {
    const result = await db.executeSql(
      'INSERT INTO Users(name,surname,phone,email,location) VALUES (?,?,?,?,?)',
      [user.name, user.surname, user.phone, user.email, user.location],
    );
    return result;
  } catch (error) {
    console.log('add user error', error);
  }
};
const updateUserById = async (db: any, user: User) => {
  console.log('Kullancı', user);
  try {
    const result = await db.executeSql(
      'UPDATE Users SET name=?, surname=?,phone=?,email=?,location=? WHERE id=?',
      [user.name, user.surname, user.phone, user.email, user.location, user.id],
    );
    console.log('rowsAffected:', result[0].rowsAffected);
    return result;
  } catch (error) {
    console.log('❌ update Error:', error);
  }
};
const deleteUserById = async (db: any, id: number) => {
  console.log('id', id);
  try {
    const result = await db.executeSql('DELETE FROM Users WHERE id=?', [id]);
    Alert.alert('Başarılı', 'Kullanıcı silindi !');
    console.log('rowsAffected:', result[0].rowsAffected);
    return result;
  } catch (error) {
    console.log('❌ update Error:', error);
  }
};
const createNotesTable = async (db: any) => {
  await db.executeSql(
    `CREATE TABLE IF NOT EXISTS Notes (
       id INTEGER PRIMARY KEY AUTOINCREMENT,
       title TEXT,
       description TEXT,
       date TEXT,
       type TEXT
                )
                `,
  );
};
const getNotes = async (db: any) => {
  try {
    const result = await db.executeSql(`SELECT * FROM Notes`);
    const notes: any = [];
    result.forEach((result: any) => {
      for (let i = 0; i < result.rows.length; i++) {
        notes.push(result.rows.item(i));
      }
    });
    return notes;
  } catch (error) {
    console.log('❌ Error notes:', error);
  }
};
const addNewNote = async (db: any, note: Note) => {
  try {
    const result = await db.executeSql(
      'INSERT INTO Notes(title,description,date,type) VALUES (?,?,?,?)',
      [note.title, note.description, note.date, note.type],
    );
    return result;
  } catch (error) {
    console.log('add note error', error);
  }
};
const updateNoteById = async (db: any, note: Note) => {
  console.log("günelleck veri",note)
  try {
    const result = await db.executeSql(
      'UPDATE Notes SET title=?, description=?,date=?,type=? WHERE id=?',
      [note.title, note.description, note.date, note.type, note.id],
    );
    console.log('rowsAffected:', result[0].rowsAffected);
    return result;
  } catch (error) {
    console.log('❌ update Error:', error);
  }
};
const deleteNoteById = async (db: any, id: number) => {
  console.log('id', id);
  try {
    const result = await db.executeSql('DELETE FROM Notes WHERE id=?', [id]);
    Alert.alert('Başarılı', 'Note silindi !');
    console.log('rowsAffected:', result[0].rowsAffected);
    return result;
  } catch (error) {
    console.log('❌ update Error:', error);
  }
};
export {
  getDBconnection,
  createUserTable,
  getUsers,
  addNewUser,
  getUserById,
  updateUserById,
  deleteUserById,
  createNotesTable,
  getNotes,
  addNewNote,
  updateNoteById,
  deleteNoteById
};
