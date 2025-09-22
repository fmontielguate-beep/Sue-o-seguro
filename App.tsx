import React, { useState } from 'react';
import { courseModules } from './constants';
import ProgressBar from './components/ProgressBar';
import Quiz from './components/Quiz';
import Login from './components/Login';
import Landing from './components/Landing';
import { ModuleData, User } from './types';

// Declara jsPDF para que TypeScript no se queje
declare const jspdf: any;

const App: React.FC = () => {
    const [mode, setMode] = useState<'landing' | 'trial' | 'student'>('landing');
    const [user, setUser] = useState<User | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [currentModuleIndex, setCurrentModuleIndex] = useState<number>(0);
    const [isCourseCompleted, setIsCourseCompleted] = useState<boolean>(false);
    const [totalCorrect, setTotalCorrect] = useState<number>(0);

    const totalModules = courseModules.length;
    const totalQuestions = courseModules.reduce((sum, module) => sum + module.quiz.length, 0);

    const handleModeSelect = (selectedMode: 'trial' | 'student') => {
        setMode(selectedMode);
    };

    const handleLogin = (userData: User) => {
        setUser(userData);
        setIsAuthenticated(true);
    };

    const handleNextModule = (score: number) => {
        setTotalCorrect(prev => prev + score);
        if (currentModuleIndex < totalModules - 1) {
            setCurrentModuleIndex(currentModuleIndex + 1);
        } else {
            setIsCourseCompleted(true);
            // Marcar como completado solo para la versión de estudiantes
            if(user && mode === 'student') {
                localStorage.setItem(`course_completed_${user.professionalId}`, 'true');
            }
        }
    };
    
    const handleRestart = () => {
        // El reinicio ya no es posible para el mismo usuario
        // Esta función podría usarse para cerrar sesión en el futuro
        window.location.reload();
    };

    const generatePDF = () => {
        if (!user) return;
        const { jsPDF } = jspdf;
        const doc = new jsPDF();

        doc.setFontSize(22);
        doc.text("Certificado de Finalización", 105, 25, { align: 'center' });

        doc.setFontSize(14);
        doc.text("Este certificado acredita que:", 105, 45, { align: 'center' });

        doc.setFontSize(20).setFont(undefined, 'bold');
        doc.text(`${user.firstName} ${user.lastName}`, 105, 60, { align: 'center' });

        doc.setFontSize(12).setFont(undefined, 'normal');
        doc.text(`Nº de Colegiado: ${user.professionalId}`, 105, 70, { align: 'center' });

        doc.text("ha completado satisfactoriamente el curso:", 105, 90, { align: 'center' });
        doc.setFontSize(16).setFont(undefined, 'bold');
        doc.text("Guía Interactiva de Sueño Seguro para Bebés", 105, 100, { align: 'center' });
        
        doc.setFontSize(14).setFont(undefined, 'normal');
        doc.text(`Resultado Obtenido: ${totalCorrect} de ${totalQuestions} respuestas correctas.`, 105, 120, { align: 'center' });

        doc.setFontSize(12);
        doc.text(`Fecha de finalización: ${new Date().toLocaleDateString('es-ES')}`, 105, 130, { align: 'center' });

        doc.save(`Certificado-${user.lastName}-${user.firstName}.pdf`);
    };

    if (mode === 'landing') {
        return <Landing onSelectMode={handleModeSelect} />;
    }

    if (!isAuthenticated) {
        return <Login onLogin={handleLogin} mode={mode} />;
    }
    
    const currentModule: ModuleData = courseModules[currentModuleIndex];

    if (isCourseCompleted) {
        return (
            <div className="min-h-screen bg-sky-50 flex items-center justify-center p-4">
                <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-8 text-center transition-transform transform hover:scale-105">
                    <h1 className="text-4xl font-bold text-teal-600 mb-4">¡Felicitaciones, {user?.firstName}!</h1>
                    <p className="text-lg text-gray-700 mb-2">Has completado la Guía Interactiva de Sueño Seguro para Bebés.</p>
                    <div className="bg-teal-100 border-t-4 border-b-4 border-teal-500 text-teal-900 px-4 py-3 my-6 rounded-lg shadow-inner">
                        <p className="font-bold text-xl">Tu nota final es:</p>
                        <p className="text-4xl font-extrabold my-2">{totalCorrect} / {totalQuestions}</p>
                        <p className="text-sm">Ahora tienes el conocimiento para crear un ambiente más seguro para tu pequeño/a.</p>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                         <button
                            onClick={generatePDF}
                            className="bg-green-500 text-white font-bold py-3 px-8 rounded-full hover:bg-green-600 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-300 ease-in-out shadow-lg"
                        >
                            Descargar Certificado PDF
                        </button>
                        <button
                            onClick={handleRestart}
                            className="bg-gray-500 text-white font-bold py-3 px-8 rounded-full hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-300 transition-all duration-300 ease-in-out shadow-lg"
                        >
                            Finalizar Sesión
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-sky-50 p-4 sm:p-8">
            <div className="max-w-4xl mx-auto">
                <header className="text-center mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-sky-800">Guía Interactiva de Sueño Seguro</h1>
                    <p className="text-lg text-gray-600 mt-2">Bienvenido/a, {user?.firstName} {user?.lastName}</p>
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