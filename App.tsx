
import React, { useState } from 'react';
import { courseModules } from './constants';
import ProgressBar from './components/ProgressBar';
import Quiz from './components/Quiz';
import { ModuleData } from './types';

const App: React.FC = () => {
    const [currentModuleIndex, setCurrentModuleIndex] = useState<number>(0);
    const [isCourseCompleted, setIsCourseCompleted] = useState<boolean>(false);
    
    const totalModules = courseModules.length;
    const currentModule: ModuleData = courseModules[currentModuleIndex];

    const handleNextModule = () => {
        if (currentModuleIndex < totalModules - 1) {
            setCurrentModuleIndex(currentModuleIndex + 1);
        } else {
            setIsCourseCompleted(true);
        }
    };
    
    const handleRestart = () => {
        setCurrentModuleIndex(0);
        setIsCourseCompleted(false);
    };

    if (isCourseCompleted) {
        return (
            <div className="min-h-screen bg-sky-50 flex items-center justify-center p-4">
                <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-8 text-center transition-transform transform hover:scale-105">
                    <h1 className="text-4xl font-bold text-teal-600 mb-4">¡Felicitaciones!</h1>
                    <p className="text-lg text-gray-700 mb-6">Has completado la Guía Interactiva de Sueño Seguro para Bebés. Ahora tienes el conocimiento para crear un ambiente más seguro para tu pequeño/a.</p>
                     <div className="text-6xl mb-6">🎉</div>
                    <button
                        onClick={handleRestart}
                        className="bg-teal-500 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-600 focus:outline-none focus:ring-4 focus:ring-teal-300 transition-all duration-300 ease-in-out shadow-lg"
                    >
                        Repetir el Curso
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-sky-50 p-4 sm:p-8">
            <div className="max-w-4xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-sky-800">Guía Interactiva de Sueño Seguro</h1>
                    <p className="text-lg text-gray-600 mt-2">Un curso para padres y cuidadores</p>
                </header>

                <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-8">
                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-gray-800 mb-2">Progreso del Curso</h2>
                        <ProgressBar current={currentModuleIndex + 1} total={totalModules} />
                    </div>

                    <article>
                        <h2 className="text-2xl sm:text-3xl font-bold text-sky-700 mb-4 border-b-2 border-sky-200 pb-2">{currentModule.title}</h2>
                        <div className="prose max-w-none">
                            {currentModule.content}
                        </div>
                    </article>
                </div>

                <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-8">
                     <div className="bg-sky-100 border-l-4 border-sky-500 text-sky-800 p-4 rounded-r-lg mb-6">
                        <h3 className="font-bold text-lg mb-1">Resumen del Módulo</h3>
                        <p>{currentModule.summary}</p>
                    </div>

                    <Quiz key={currentModuleIndex} questions={currentModule.quiz} onQuizComplete={handleNextModule} isLastModule={currentModuleIndex === totalModules - 1} />
                </div>
            </div>
        </div>
    );
};

export default App;
