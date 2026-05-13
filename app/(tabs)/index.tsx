import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

const Profile = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://www.ptichka.ru/data/cache/2018jan/13/57/49869_74018.jpg' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Муслим</Text>
        <Text style={styles.subtitle}>React Разроботчик</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>О себе</Text>
        <Text style={styles.description}>
          Что то о себе, что то что то что то что то еще что то что то
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Контактная информация</Text>

        <View style={styles.row}>
          <Text style={styles.icon}>Телефон:</Text>
          <Text style={styles.text}>+7 676 767 67 67</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.icon}>Email</Text>
          <Text style={styles.text}>muslim@mail.com</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f4f7',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#428ce1ff',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: '#fff',
    marginBottom: 10,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#e0e0e0',
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginTop: 15,
    padding: 18,
    borderRadius: 15,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  icon: {
    fontSize: 18,
    marginRight: 10,
  },
  text: {
    fontSize: 15,
  },
});
