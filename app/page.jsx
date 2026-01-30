"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { PlusCircle, MinusCircle, Trash2 } from "lucide-react";

/* =======================
   CATEGORIAS
======================= */
const EXPENSE_CATEGORIES = [
  "Lazer",
  "Alimentação",
  "Aluguel",
  "Transporte",
  "Assinaturas",
  "Saúde",
  "Educação",
  "Compras",
  "Outros",
];

const INCOME_CATEGORIES = [
  "Salário",
  "Freelas",
  "Comissões",
  "Investimentos",
  "Extras",
];

/* =======================
   MENSAGENS (20)
======================= */
const EXPENSE_MESSAGES = [
  "💸 Ai… esse gasto fez o saldo piscar!",
  "😅 Gastou, mas pelo menos anotou.",
  "📉 O saldo sentiu essa.",
  "👀 Olho vivo nesses gastos!",
  "💳 Cartão respirou fundo agora.",
  "⚠️ Mais um gasto registrado!",
  "😬 Esse foi necessário… né?",
  "🧾 Controle é poder!",
  "💥 Foi-se o dinheiro!",
  "🚨 Atenção ao ritmo!",
  "🤏 Pequeno gasto, grande impacto.",
  "😵 O financeiro sentiu.",
  "📉 Menos saldo, mais consciência.",
  "🧠 Gastar com controle é maturidade.",
  "💸 Anotado sem julgamento!",
  "😮 Esse doeu um pouco.",
  "⚖️ Equilíbrio é tudo.",
  "🧯 Apagando incêndio financeiro.",
  "📊 Pelo menos entrou no gráfico.",
  "😎 Registrado com sucesso!",
];

const INCOME_MESSAGES = [
  "💰 Dinheiro entrando! Boa!",
  "🚀 Receita adicionada!",
  "📈 Saldo subindo!",
  "😄 O financeiro agradece!",
  "🔥 Caixa respirou aliviado.",
  "🤑 Essa veio em boa hora!",
  "👏 Boa! Mais renda!",
  "✨ Dinheiro novo no jogo.",
  "💵 Entrada confirmada!",
  "🥂 Hora de comemorar!",
  "📊 Crescimento registrado!",
  "😎 Agora sim!",
  "🏦 Caixa mais forte!",
  "📈 Evolução real!",
  "💰 Receita é sempre bem-vinda!",
  "🚀 Subindo de nível!",
  "🧠 Inteligência financeira!",
  "💼 Caixa empresarial feliz.",
  "💸 O oposto do gasto 😅",
  "🔥 Saldo agradeceu!",
];

export default function AppFinanceiro() {
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [message, setMessage] = useState("");
  const [leisureLimit, setLeisureLimit] = useState(500);

  /* =======================
     CÁLCULOS
  ======================= */
  const totalIncome = useMemo(
    () => incomes.reduce((acc, i) => acc + i.value, 0),
    [incomes]
  );

  const totalExpense = useMemo(
    () => expenses.reduce((acc, e) => acc + e.value, 0),
    [expenses]
  );

  const balance = totalIncome - totalExpense;

  const leisureSpent = expenses
    .filter((e) => e.category === "Lazer")
    .reduce((a, b) => a + b.value, 0);

  const expenseChart = EXPENSE_CATEGORIES.map((cat) => ({
    name: cat,
    value: expenses
      .filter((e) => e.category === cat)
      .reduce((a, b) => a + b.value, 0),
  })).filter((e) => e.value > 0);

  const incomeChart = INCOME_CATEGORIES.map((cat) => ({
    name: cat,
    value: incomes
      .filter((i) => i.category === cat)
      .reduce((a, b) => a + b.value, 0),
  })).filter((i) => i.value > 0);

  /* =======================
     AÇÕES
  ======================= */
  function addExpense() {
    const value = Number(prompt("Valor do gasto:"));
    const category = prompt(
      `Categoria:\n${EXPENSE_CATEGORIES.join(", ")}`
    );
    if (!value || !category) return;

    setExpenses([
      ...expenses,
      { id: Date.now(), value, category, date: new Date() },
    ]);

    setMessage(
      EXPENSE_MESSAGES[
        Math.floor(Math.random() * EXPENSE_MESSAGES.length)
      ]
    );
  }

  function addIncome() {
    const value = Number(prompt("Valor da renda:"));
    const category = prompt(
      `Categoria:\n${INCOME_CATEGORIES.join(", ")}`
    );
    if (!value || !category) return;

    setIncomes([
      ...incomes,
      { id: Date.now(), value, category, date: new Date() },
    ]);

    setMessage(
      INCOME_MESSAGES[
        Math.floor(Math.random() * INCOME_MESSAGES.length)
      ]
    );
  }

  function removeExpense(id) {
    setExpenses(expenses.filter((e) => e.id !== id));
  }

  function removeIncome(id) {
    setIncomes(incomes.filter((i) => i.id !== id));
  }

  /* =======================
     UI
  ======================= */
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 via-green-500 to-yellow-400 p-4 text-white">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold mb-4"
      >
        Dashboard Financeiro
      </motion.h1>

      {/* SALDO */}
      <div className="bg-white text-black rounded-2xl p-4 shadow-xl mb-4">
        <p className="text-sm text-gray-500">Saldo disponível (mês)</p>
        <h2
          className={`text-3xl font-bold ${
            balance >= 0 ? "text-green-600" : "text-red-600"
          }`}
        >
          R$ {balance.toFixed(2)}
        </h2>

        <div className="flex gap-3 mt-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={addIncome}
            className="flex-1 bg-green-600 text-white py-3 rounded-xl flex items-center justify-center gap-2"
          >
            <PlusCircle /> Renda
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={addExpense}
            className="flex-1 bg-red-600 text-white py-3 rounded-xl flex items-center justify-center gap-2"
          >
            <MinusCircle /> Gasto
          </motion.button>
        </div>

        {message && (
          <motion.p
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-3 text-center font-medium"
          >
            {message}
          </motion.p>
        )}
      </div>

      {/* SEMÁFORO */}
      <div className="bg-white text-black rounded-2xl p-4 shadow mb-4">
        <p className="font-semibold">Semáforo Financeiro</p>
        <p className="mt-2 text-lg font-bold">
          {balance > 0
            ? "🟢 Financeiro saudável"
            : "🔴 Atenção ao saldo"}
        </p>
      </div>

      {/* LIMITE DE LAZER */}
      <div className="bg-white text-black rounded-2xl p-4 shadow mb-4">
        <p className="font-semibold">Limite de Lazer</p>
        <p>
          R$ {leisureSpent.toFixed(2)} / R$ {leisureLimit}
        </p>
        {leisureSpent > leisureLimit && (
          <p className="text-red-600 font-semibold">
            ⚠️ Limite de lazer estourado!
          </p>
        )}
      </div>

      {/* GRÁFICOS */}
      <div className="bg-white text-black rounded-2xl p-4 shadow mb-4 h-64">
        <p className="font-semibold mb-2">Gastos por Categoria</p>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={expenseChart} dataKey="value" nameKey="name">
              {expenseChart.map((_, i) => (
                <Cell
                  key={i}
                  fill={[
                    "#16a34a",
                    "#22c55e",
                    "#4ade80",
                    "#fde047",
                    "#facc15",
                  ][i % 5]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white text-black rounded-2xl p-4 shadow h-64">
        <p className="font-semibold mb-2">Receitas por Categoria</p>
        <ResponsiveContainer>
          <BarChart data={incomeChart}>
            <XAxis dataKey="name" />
            <Tooltip />
            <Bar dataKey="value" fill="#16a34a" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
