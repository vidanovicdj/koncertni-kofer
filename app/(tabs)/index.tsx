import { Image, StyleSheet, Text, View } from 'react-native';


export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.headerTitle}>
        <Image
          source = {require('@/assets/images/suitcase-logo.png')}
          style = {styles.logo} 
        />
        <Text style={styles.title}>Koncertni kofer</Text>
      </View>
      <View style={styles.hero}>
        <Image 
          source={require('@/assets/images/milan.png')}
          style={styles.heroPicture}
        />
      </View>
      <View style={styles.welcome}>
        <Text style={styles.welcomeTitle}>Dobro došao!</Text>
        <Text style={styles.welcomeText}>Započni pakovanje novog kofera danas!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E7ECEF",
  },
  headerTitle: {
    paddingTop: 70,
    paddingLeft: 30,
    paddingRight: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#42230C',
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  heroPicture: {
    width: 256,
    height: 665,
    resizeMode: 'contain',
  },
  welcome: {
    backgroundColor: '#6096BA',
    height: '30%',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    justifyContent: 'center',
    alignContent: 'space-between',
    alignItems: 'center'
  },
  welcomeTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#E7ECEF',
    paddingBottom: 20,
  },
  welcomeText: {
    fontSize: 17,
    color: '#274C77',
    paddingTop: 20,
  },
});
