
import React from 'react';

interface LandingProps {
  onSelectMode: (mode: 'trial' | 'student') => void;
}

const Landing: React.FC<LandingProps> = ({ onSelectMode }) => {
  return (
    <div className="min-h-screen bg-sky-100 flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-sky-800">Bienvenido a la Guía Interactiva de Sueño Seguro para Bebés</h1>
        <p className="text-gray-600 mt-4 mb-8">
            Este curso está diseñado para proporcionar información vital sobre las prácticas de sueño seguro basadas en las últimas recomendaciones de la AAP.
        </p>
        
        <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-700">Por favor, selecciona tu modo de acceso:</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button
                    onClick={() => onSelectMode('student')}
                    className="w-full sm:w-auto bg-teal-500 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-600 focus:outline-none focus:ring-4 focus:ring-teal-300 transition-all duration-300 ease-in-out shadow-lg"
                >
                    Versión para Estudiantes
                </button>
                <button
                    onClick={() => onSelectMode('trial')}
                    className="w-full sm:w-auto bg-sky-600 text-white font-bold py-3 px-8 rounded-full hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-300 transition-all duration-300 ease-in-out shadow-lg"
                >
                    Versión de Prueba
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
