import React, { useState } from 'react';
import { Wallet, Ticket, Trophy, Sparkles, Plus, RefreshCw } from 'lucide-react';
// Імпорт вашої функції для блокчейну з другого коду
import { joinLotteryBlockchain } from "./blockchainUtils";

export default function App() {
  // --- СТЕЙТИ ---
  const [participants, setParticipants] = useState([]);
  const [name, setName] = useState('');
  const [winner, setWinner] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const [showBalance, setShowBalance] = useState(true); // Додано з другого коду (за замовчуванням показуємо)

  // --- ЛОГІКА З ДРУГОГО КОДУ ---
  const ticketPrice = 100; // Вартість участі (грн)
  const totalBalance = participants.length * ticketPrice; // Динамічний підрахунок

  // Додавання учасника (об'єднана логіка)
  const addParticipant = (e) => {
    e.preventDefault();
    if (name.trim()) {
      setParticipants([...participants, name.trim()]);
      setName('');
      setWinner(null);

      // Виклик функції для приєднання до лотереї (з другого коду)
      try {
        joinLotteryBlockchain();
      } catch (error) {
        console.error("Помилка виклику контракту:", error);
      }
    }
  };

  // Логіка визначення переможця (робочий рандом + анімація з дизайну)
  const handleDraw = () => {
    if (participants.length === 0) {
      alert("Немає учасників!");
      return;
    }
    if (participants.length < 2) {
      alert("Потрібно хоча б 2 учасники для розіграшу!");
      return;
    }

    setIsRolling(true);
    setWinner(null);

    let count = 0;
    const interval = setInterval(() => {
      // Показуємо випадкове ім'я (ефект перебору)
      const randomIdx = Math.floor(Math.random() * participants.length);
      setWinner(participants[randomIdx]);
      count++;

      // Зупиняємо через 20 змін (приблизно 2 секунди)
      if (count > 20) {
        clearInterval(interval);
        setIsRolling(false);
        // Фінальний вибір переможця (надійна логіка з другого коду)
        const finalRandomIndex = Math.floor(Math.random() * participants.length);
        setWinner(participants[finalRandomIndex]);
      }
    }, 100);
  };

  // Очищення всього
  const resetGame = () => {
    setParticipants([]);
    setWinner(null);
    setIsRolling(false);
  };

  return (
    <div className="min-h-screen bg-[#020514] text-white font-sans flex flex-col items-center relative overflow-x-hidden selection:bg-blue-500 selection:text-white">

      {/* HEADER */}
      <nav className="w-full max-w-7xl p-6 flex justify-between items-center z-20">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-black tracking-tighter italic">
            <span className="text-white">Crypt</span>
            <span className="text-blue-500">Raffle</span>
          </h1>
        </div>
        <button className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-full font-bold text-xs flex items-center gap-2 shadow-[0_0_15px_rgba(37,99,235,0.6)] transition-all">
          <Wallet className="w-4 h-4" /> Connect wallet
        </button>
      </nav>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl px-4 z-20 mt-[-20px]">

        {/* Prize Info (Тепер динамічно бере totalBalance з логіки) */}
        <div className="text-center mb-8 relative">
          <Sparkles className="absolute -top-6 -left-12 text-blue-400 w-8 h-8 animate-pulse" />

          <button
            onClick={() => setShowBalance(!showBalance)}
            className="text-gray-400 font-bold tracking-[0.2em] text-xs uppercase mb-2 hover:text-white transition-colors cursor-pointer"
          >
            {showBalance ? 'Приховати баланс' : 'Показати баланс'}
          </button>

          {showBalance ? (
            <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#FFE580] to-[#B38B00] drop-shadow-lg">
              {totalBalance} грн
            </h2>
          ) : (
            <h2 className="text-5xl md:text-6xl font-black text-gray-600 drop-shadow-lg">
              *** грн
            </h2>
          )}
        </div>

        {/* --- БЛОК ГРИ --- */}
        <div className="w-full bg-[#0F1528] border border-blue-500/20 rounded-3xl p-6 shadow-2xl relative overflow-hidden">

          {/* Світіння всередині картки */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

          {/* 1. ФОРМА ДОДАВАННЯ */}
          <form onSubmit={addParticipant} className="flex gap-3 mb-6 relative z-10">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Введіть ім'я учасника..."
              className="flex-1 bg-[#0b0f19] border border-blue-500/30 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-blue-400 transition-all placeholder:text-gray-600"
            />
            <button
              type="submit"
              disabled={!name.trim()}
              className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 rounded-xl transition-all shadow-lg shadow-blue-600/20"
            >
              <Plus className="w-6 h-6" />
            </button>
          </form>

          {/* 2. СПИСОК УЧАСНИКІВ */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2 px-1">
              <span className="text-xs font-bold text-gray-400 uppercase">Список ({participants.length})</span>
              {participants.length > 0 && (
                <button onClick={resetGame} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
                  <RefreshCw size={12} /> Очистити
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto custom-scrollbar">
              {participants.length === 0 ? (
                <div className="w-full py-4 text-center text-gray-600 text-sm border border-dashed border-gray-800 rounded-xl">
                  Поки що пусто... Додайте учасників
                </div>
              ) : (
                participants.map((p, i) => (
                  <span key={i} className="bg-[#1a233a] border border-white/5 text-blue-100 px-3 py-1 rounded-lg text-sm flex items-center">
                    <span className="text-blue-500 mr-2 text-[10px] opacity-50">#{i + 1}</span>
                    {p}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* 3. КНОПКА РОЗІГРАШУ */}
          <button
            onClick={handleDraw}
            disabled={participants.length < 2 || isRolling}
            className="w-full relative group bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black uppercase text-lg py-5 rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:shadow-[0_0_50px_rgba(6,182,212,0.5)] disabled:grayscale disabled:opacity-30 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            {isRolling ? 'Обираємо...' : 'ВИЗНАЧИТИ ПЕРЕМОЖЦЯ'}
            {!isRolling && <Ticket className="absolute right-6 top-1/2 -translate-y-1/2 opacity-20 w-8 h-8 rotate-12" />}
          </button>

        </div>

        {/* --- ПЕРЕМОЖЕЦЬ --- */}
        {winner && !isRolling && (
          <div className="mt-8 animate-bounce w-full max-w-md">
            <div className="bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-600 p-[2px] rounded-2xl shadow-[0_0_50px_rgba(234,179,8,0.5)]">
              <div className="bg-[#0b1229] rounded-2xl p-6 text-center">
                <p className="text-yellow-500 font-bold uppercase tracking-widest text-xs mb-2">Winner Winner</p>
                <h3 className="text-4xl font-black text-white drop-shadow-md mb-2">{winner}</h3>
                <Trophy className="w-10 h-10 text-yellow-400 mx-auto mt-2" />
              </div>
            </div>
          </div>
        )}

      </main>

      {/* --- BACKGROUND GLOWS --- */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

    </div>
  );
}