import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function DetailScreen({ route }) {
  const { currency } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        {currency.code}/BRL
      </Text>

      <View style={styles.graph}>
        <Text style={styles.graphText}>
          Gráfico
        </Text>
      </View>

      <View style={styles.infoBox}>
        <InfoItem
          label="Alta"
          value={currency.high}
        />

        <InfoItem
          label="Baixa"
          value={currency.low}
        />

        <InfoItem
          label="Variação"
          value={currency.varBid}
        />

        <InfoItem
          label="Variação %"
          value={`${currency.pctChange}%`}
        />

        <InfoItem
          label="Compra"
          value={currency.bid}
        />

        <InfoItem
          label="Venda"
          value={currency.ask}
        />
      </View>
    </ScrollView>
  );
}

function InfoItem({ label, value }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>
        {label}
      </Text>

      <Text style={styles.value}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D1025",
    padding: 20,
  },

  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "bold",
    marginTop: 50,
    marginBottom: 30,
  },

  graph: {
    height: 220,
    backgroundColor: "#1A2142",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },

  graphText: {
    color: "#999",
    fontSize: 20,
  },

  infoBox: {
    backgroundColor: "#1A2142",
    borderRadius: 20,
    padding: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  label: {
    color: "#999",
    fontSize: 18,
  },

  value: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});