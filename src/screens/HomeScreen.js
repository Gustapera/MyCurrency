import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function HomeScreen({ navigation }) {
  const [currencies, setCurrencies] = useState([]);

  useEffect(() => {
    loadCurrencies();
  }, []);

  async function loadCurrencies() {
    try {
      const response = await fetch(
        "https://economia.awesomeapi.com.br/last/BTC-BRL,ETH-BRL,SOL-BRL,XRP-BRL,BNB-BRL,LTC-BRL"
      );

      const data = await response.json();

      setCurrencies([
        data.BTCBRL,
        data.ETHBRL,
        data.SOLBRL,
        data.XRPBRL,
        data.BNBBRL,
        data.LTCBRL,
      ]);
    } catch (error) {
      console.log(error);
    }
  }

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("Details", {
          currency: item,
        })
      }
    >
      <Text style={styles.code}>{item.code}</Text>

      <Text style={styles.name}>{item.name}</Text>

      <Text style={styles.price}>
        R$ {Number(item.bid).toLocaleString("pt-BR")}
      </Text>

      <Text
        style={[
          styles.change,
          {
            color:
              Number(item.pctChange) >= 0
                ? "#00ff88"
                : "#ff5b5b",
          },
        ]}
      >
        {item.pctChange}%
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Principais Cotações</Text>

      <FlatList
        data={currencies}
        keyExtractor={(item) => item.code}
        renderItem={renderItem}
        numColumns={2}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D1025",
    paddingTop: 60,
    paddingHorizontal: 15,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#1A2142",
    width: "48%",
    margin: "1%",
    padding: 15,
    borderRadius: 15,
  },
  code: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  name: {
    color: "#999",
    marginTop: 5,
  },
  price: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
  },
  change: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "bold",
  },
});