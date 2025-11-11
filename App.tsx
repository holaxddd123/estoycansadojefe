
import React, { useState, useEffect } from 'react';
import { PinDisplay } from './components/PinDisplay';
import { NumpadButton } from './components/NumpadButton';
import { BackspaceIcon } from './components/icons/BackspaceIcon';

const PIN_LENGTH = 4;

const App: React.FC = () => {
  const [pin, setPin] = useState<string>('');
  // Estado para guardar el primer PIN introducido
  const [firstPin, setFirstPin] = useState<string | null>(null);
  // Estado para controlar si estamos en la fase de confirmación del PIN
  const [isConfirming, setIsConfirming] = useState<boolean>(false);
  // Estado para mostrar mensajes al usuario (ej: "confirma tu pin")
  const [message, setMessage] = useState<string>('');

  useEffect(() => {
    // Este efecto se ejecuta cada vez que el PIN cambia, específicamente cuando alcanza los 4 dígitos.
    if (pin.length === PIN_LENGTH) {
      
      // Si aún no estamos en modo de confirmación, significa que es la primera vez que se introduce el PIN.
      if (!isConfirming) {
        setFirstPin(pin); // Guardamos el PIN introducido
        setIsConfirming(true); // Activamos el modo de confirmación
        setMessage('confirma tu pin'); // Mostramos el mensaje para que el usuario confirme
        
        // Limpiamos los puntos después de un breve instante para que el usuario vea que se completó.
        setTimeout(() => {
          setPin('');
        }, 300);
      } else {
        // Si ya estamos en modo de confirmación, significa que el usuario ha introducido el segundo PIN.
        // Esperamos 2 segundos antes de redirigir.
        setTimeout(() => {
          // --- GUÍA PARA EL USUARIO ---
          // Cambia 'next-page.html' por la URL o el archivo al que quieres redirigir al usuario.
          // Por ejemplo: window.location.href = '/dashboard.html';
          window.location.href = 'next-page.html'; 
        }, 2000);
      }
    }
  }, [pin, isConfirming]);

  const handleNumberClick = (num: string) => {
    if (pin.length < PIN_LENGTH) {
      // Si el usuario empieza a teclear el PIN de confirmación, ocultamos el mensaje.
      if (isConfirming && message) {
        setMessage('');
      }
      setPin(prevPin => prevPin + num);
    }
  };

  const handleBackspaceClick = () => {
    setPin(prevPin => prevPin.slice(0, -1));
  };

  return (
    <div className="bg-brand-off-white min-h-screen flex flex-col items-center justify-center text-brand-red font-sans relative select-none">
      <div className="flex flex-col items-center justify-between h-full w-full max-w-xs p-4 pt-24 pb-8">
        
        {/* Contenedor para la parte superior: mensaje y puntos del PIN */}
        <div className="flex flex-col items-center">
            {/* Área para mostrar mensajes dinámicos al usuario */}
            <div className="h-8 mb-4 flex items-center">
                <p className="text-brand-gray text-lg">{message}</p>
            </div>
            <PinDisplay length={pin.length} maxLength={PIN_LENGTH} />
        </div>

        <div className="grid grid-cols-3 gap-x-[2.16rem] gap-y-[1.62rem] w-full mt-[3.75rem]">
          {[ '1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
            <NumpadButton key={num} onClick={() => handleNumberClick(num)}>
              <span className="text-2xl font-normal">{num}</span>
            </NumpadButton>
          ))}
          <div className="col-start-1" />
          <NumpadButton onClick={() => handleNumberClick('0')}>
            <span className="text-2xl font-normal">0</span>
          </NumpadButton>
          <NumpadButton onClick={handleBackspaceClick} isIcon={true}>
            <BackspaceIcon className="w-8 h-8" />
          </NumpadButton>
        </div>

        <div className="absolute bottom-10 right-10">
          <button className="text-brand-gray text-base underline">
            Opciones
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;