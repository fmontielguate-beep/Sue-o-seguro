
import React, { useState } from 'react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  mode: 'trial' | 'student';
}

const Login: React.FC<LoginProps> = ({ onLogin, mode }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    professionalId: '',
    password: ''
  });
  const [error, setError] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { firstName, lastName, professionalId, password } = formData;

    if (!firstName || !lastName || !professionalId) {
      setError('Los campos de nombre, apellidos y número de colegiado son obligatorios.');
      return;
    }
    
    if (mode === 'trial') {
        if (!password) {
            setError('Todos los campos son obligatorios para la versión de prueba.');
            return;
        }
        if (password !== 'Helena2016') {
          setError('La contraseña de la versión de prueba es incorrecta.');
          return;
        }
    }


    // Verificar si el usuario ya ha completado el curso
    const isCompleted = localStorage.getItem(`course_completed_${professionalId}`);
    if (isCompleted) {
        setError('Este número de colegiado ya ha completado el curso. No se permiten múltiples intentos.');
        return;
    }

    setError('');
    onLogin({ firstName, lastName, professionalId });
  };

  const title = mode === 'trial' ? 'Versión de Prueba' : 'Versión para Estudiantes';

  return (
    <div className="min-h-screen bg-sky-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center">
            <h1 className="text-3xl font-bold text-sky-800">Acceso al Curso</h1>
            <p className="text-gray-600 mt-2">{title}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Apellidos</label>
            <input type="text" name="lastName" id="lastName" value={formData.lastName} onChange={handleChange}
                   className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500" />
          </div>
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">Nombre</label>
            <input type="text" name="firstName" id="firstName" value={formData.firstName} onChange={handleChange}
                   className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500" />
          </div>
          <div>
            <label htmlFor="professionalId" className="block text-sm font-medium text-gray-700">Número de Colegiado</label>
            <input type="text" name="professionalId" id="professionalId" value={formData.professionalId} onChange={handleChange}
                   className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500" />
          </div>
          
          {mode === 'trial' && (
            <div>
              <label htmlFor="password"  className="block text-sm font-medium text-gray-700">Contraseña de Prueba</label>
              <input type="password" name="password" id="password" value={formData.password} onChange={handleChange}
                     className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500" />
            </div>
          )}

          {error && <p className="text-sm text-red-600 bg-red-100 p-3 rounded-md">{error}</p>}
          
          <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors">
            Iniciar Curso
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
