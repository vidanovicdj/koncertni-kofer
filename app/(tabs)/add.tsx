import { supabase } from "@/lib/supabase";
import { useState } from "react";
import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function AddScreen() {

  const [suitcase, setSuitcase] = useState('');
  const [packingDate, setPackingDate] = useState('');
  const [loading, setLoading] = useState(false);

  const addSuitcase = async () => {
    if(!suitcase.trim() || !packingDate.trim()){
      Alert.alert('Nova greškica 🤷🏻‍♂️', 'Unesi sva poljaaaa 🥺');
      return;
    }

    const selectedDate = new Date(packingDate);
    const today = new Date;
    today.setHours(0,0,0,0); //Ponistavanje sati zbog poredjenja iskljucivo datuma

    if(isNaN(selectedDate.getTime())){
      Alert.alert('Nova greškica 🤷🏻‍♂️', 'Nije dobar format datuma. 🤦🏻‍♂️ Koristi format yyyy-mm-dd!')
    }

    if(selectedDate < today){
      Alert.alert('Nova greškica 🤷🏻‍♂️', 'Ne možeš da se pakuješ u prošlosti... 🤨');
    }

    { /* Upisivanje u bazu */ }
    setLoading(true);
    try {
      const {data, error} = await supabase
        .from('suitcases')
        .insert([
          {
            suitcaseName: suitcase.trim(),
            packingDate: packingDate.trim()
          }
        ])
        .select();

      if(error) throw error;

      Alert.alert('USPEEEEEH', 'Bravoo, dodao si kofer! 🥳');

      setSuitcase('');
      setPackingDate('');

    }
    catch (error: any) {
      Alert.alert('Nova greškica 🤷🏻‍♂️', error.message);
    }
    finally {
      setLoading(false);
    }
  }

  return(
    <View style = {styles.container}>
      <View style = {styles.headerTitle}>
        <Image
          source = {require('@/assets/images/suitcase-logo.png')}
          style = {styles.logo} 
        />
        <Text style={styles.title}>Spakuj novi kofer</Text>
      </View>
      <Text style={styles.infoText}>Unesi informacije o koferu.</Text>
      <View style={styles.formContainer}>
        {/* Polje za naziv kofera */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Naziv kofera:</Text>
          <TextInput
            style={styles.mainInput}
            placeholder="npr. Koreni - Izmir"
            value={suitcase}
            onChangeText={setSuitcase}
          />
        </View>
        {/* Polje za unos stavki */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Datum pakovanja:</Text>
          <TextInput
            style={styles.mainInput}
            placeholder="npr. 2026-9-15"
            value={packingDate}
            onChangeText={setPackingDate}
          />
        </View>
        <TouchableOpacity style={styles.addButton} onPress={addSuitcase} disabled={loading}>
          <Text style={styles.buttonText}>Dodaj</Text>
        </TouchableOpacity>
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
  infoText: {
    fontSize: 12,
    color: '#8B8C89',
    paddingTop: 20,
    textAlign: 'center',
  },
  formContainer: {
    marginTop: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    gap: 20,
  },
  inputSection: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  label: {
    color: "#274C77",
    fontSize: 14,
    width: 150,
  },
  mainInput: {
    flex: 1,
    height: 40,
    backgroundColor: "#E7ECEF",
    borderStyle: 'solid',
    borderWidth: 2,
    borderColor: "#274C77",
    borderRadius: 20,
    fontSize: 14,
    paddingHorizontal: 16,
    
  },
  addButton: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    paddingHorizontal: 40,
    paddingVertical: 10,
    backgroundColor: "#274C77",
    borderRadius: 20,
  },
  buttonText: {
    color: "#E7ECEF",
    fontSize: 15,
  },
});