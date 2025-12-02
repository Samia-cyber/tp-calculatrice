import React, { useState } from 'react';

export default function App() {
  const [valeur1, setValeur1] = useState('');
  const [valeur2, setValeur2] = useState('');
  const [operation, setOperation] = useState('');
  const [resultat, setResultat] = useState('');

  const calculer = () => {
    const num1 = parseFloat(valeur1);
    const num2 = parseFloat(valeur2);

    if (isNaN(num1) || isNaN(num2)) {
      setResultat('Veuillez entrer des nombres valides');
      return;
    }

    if (!operation) {
      setResultat('Veuillez choisir une opération');
      return;
    }

    let res = 0;
    switch (operation) {
      case '+':
        res = num1 + num2;
        break;
      case '-':
        res = num1 - num2;
        break;
      case '*':
        res = num1 * num2;
        break;
      default:
        res = 0;
    }

    setResultat(`Résultat: ${res}`);
  };

  const clear = () => {
    setValeur1('');
    setValeur2('');
    setOperation('');
    setResultat('');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          TP Calculatrice
        </h1>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Valeur 1:
          </label>
          <input
            type="number"
            value={valeur1}
            onChange={(e) => setValeur1(e.target.value)}
            placeholder="Entrez un nombre"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">
            Valeur 2:
          </label>
          <input
            type="number"
            value={valeur2}
            onChange={(e) => setValeur2(e.target.value)}
            placeholder="Entrez un nombre"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <p className="text-gray-700 font-semibold mb-3 mt-6">
          Choisir une opération:
        </p>
        <div className="flex justify-around mb-6">
          <button
            onClick={() => setOperation('+')}
            className={`w-16 h-16 rounded-full text-2xl font-bold border-2 transition-all ${
              operation === '+'
                ? 'bg-green-500 border-green-600 text-white shadow-lg scale-110'
                : 'bg-gray-200 border-gray-300 text-gray-800 hover:bg-gray-300'
            }`}
          >
            +
          </button>

          <button
            onClick={() => setOperation('-')}
            className={`w-16 h-16 rounded-full text-2xl font-bold border-2 transition-all ${
              operation === '-'
                ? 'bg-green-500 border-green-600 text-white shadow-lg scale-110'
                : 'bg-gray-200 border-gray-300 text-gray-800 hover:bg-gray-300'
            }`}
          >
            -
          </button>

          <button
            onClick={() => setOperation('*')}
            className={`w-16 h-16 rounded-full text-2xl font-bold border-2 transition-all ${
              operation === '*'
                ? 'bg-green-500 border-green-600 text-white shadow-lg scale-110'
                : 'bg-gray-200 border-gray-300 text-gray-800 hover:bg-gray-300'
            }`}
          >
            ×
          </button>
        </div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={calculer}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            Calculer
          </button>

          <button
            onClick={clear}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-lg transition-colors"
          >
            Clear
          </button>
        </div>

        {resultat !== '' && (
          <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 text-center animate-fade-in">
            <p className="text-2xl font-bold text-green-600">{resultat}</p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
