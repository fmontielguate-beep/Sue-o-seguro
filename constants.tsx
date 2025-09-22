
import React from 'react';
import { ModuleData } from './types';

export const courseModules: ModuleData[] = [
  {
    title: "Módulo 1: Introducción y Definiciones Clave",
    content: (
      <div className="space-y-4 text-gray-700">
        <p>¡Bienvenido/a a la guía de sueño seguro para bebés! Entender algunos términos médicos puede parecer complicado, pero estamos aquí para hacerlo simple. Antes, los doctores usaban el término ALTE (evento de aparente amenaza a la vida) para describir un episodio alarmante en un bebé. Sin embargo, era muy vago y causaba mucha ansiedad.</p>
        <p>En 2016, la Academia Americana de Pediatría (AAP) introdujo un nuevo término más específico: <strong>BRUE (Evento Breve, Resuelto e Inexplicado)</strong>. Esto ayuda a los médicos a clasificar mejor estos eventos y evitar pruebas y hospitalizaciones innecesarias.</p>
        <h3 className="text-xl font-semibold text-sky-700 pt-2">Términos que debes conocer:</h3>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li><strong>SIDS (o SMSL en español):</strong> Síndrome de Muerte Súbita del Lactante. Es la muerte inesperada de un bebé menor de 1 año que permanece sin explicación después de una investigación completa.</li>
          <li><strong>SUID:</strong> Muerte Súbita Inesperada del Lactante. Es un término general que incluye el SIDS, así como muertes por asfixia accidental o causas desconocidas.</li>
          <li><strong>BRUE:</strong> Un evento en un bebé menor de 1 año donde presenta cambios en la respiración, color, tono muscular o nivel de respuesta, pero que dura menos de un minuto y el bebé vuelve a la normalidad. Lo más importante: para ser un BRUE, el médico no debe encontrar una causa obvia.</li>
        </ul>
        <p>Este curso te ayudará a entender la diferencia entre estos conceptos y, lo más importante, a conocer las pautas para un ambiente de sueño seguro.</p>
      </div>
    ),
    summary: "Este módulo introduce los términos básicos como SIDS, SUID y BRUE. El término BRUE reemplazó al antiguo ALTE para ser más específico y reducir la ansiedad y los exámenes innecesarios en los bebés.",
    quiz: [
      {
        questionText: "¿Qué término fue reemplazado por BRUE para ser más específico?",
        options: ["SIDS", "ALTE", "SUID", "Asfixia"],
        correctAnswerIndex: 1,
        explanation: "BRUE (Evento Breve, Resuelto e Inexplicado) reemplazó a ALTE (evento de aparente amenaza a la vida) para proporcionar una definición más clara y útil."
      },
      {
        questionText: "¿Qué significa SIDS (o SMSL en español)?",
        options: ["Una enfermedad cardíaca", "Muerte súbita de un lactante sin causa explicable", "Cualquier muerte infantil", "Un problema respiratorio común"],
        correctAnswerIndex: 1,
        explanation: "SIDS es el Síndrome de Muerte Súbita del Lactante, definido como una muerte que no se puede explicar incluso después de una investigación exhaustiva."
      },
      {
        questionText: "Para que un evento sea considerado un BRUE, debe...",
        options: ["Durar más de 5 minutos", "Tener una causa clara como el reflujo", "Ser breve (generalmente < 1 min) y resolverse por sí solo", "Requerir siempre hospitalización"],
        correctAnswerIndex: 2,
        explanation: "La definición de BRUE requiere que el evento sea breve, que el bebé vuelva a la normalidad por sí mismo y que no haya una explicación obvia tras el examen médico."
      },
      {
        questionText: "¿Cuál de estos es un término 'paraguas' que incluye SIDS y otras muertes súbitas?",
        options: ["BRUE", "ALTE", "SUID", "Apnea"],
        correctAnswerIndex: 2,
        explanation: "SUID (Muerte Súbita Inesperada del Lactante) es el término general que abarca todas las muertes súbitas en bebés, incluyendo SIDS, asfixia accidental, etc."
      },
      {
        questionText: "Un bebé que tiene un BRUE, ¿está directamente relacionado con un mayor riesgo de SIDS?",
        options: ["Sí, es la causa principal", "No, los estudios no han encontrado una relación causal", "Solo si el bebé es prematuro", "Sí, es una señal de advertencia directa"],
        correctAnswerIndex: 1,
        explanation: "Una de las razones para crear el término BRUE fue aclarar que estos eventos no están directamente relacionados con el SIDS, a diferencia de lo que se pensaba con el ALTE."
      },
    ]
  },
  {
    title: "Módulo 2: Entendiendo el BRUE a Fondo",
    content: (
       <div className="space-y-4 text-gray-700">
        <p>Un BRUE puede ser aterrador para cualquier padre o cuidador. Imagina que tu bebé de repente deja de respirar, se pone pálido o azul, o su cuerpo se pone rígido o flácido. Afortunadamente, en un BRUE, el episodio es muy corto y el bebé se recupera completamente.</p>
        <p>Cuando un bebé llega al médico después de un evento así, el doctor lo evalúa para decidir si es un BRUE de <strong>bajo riesgo</strong> o si necesita más investigación. Esto es clave para evitar tratamientos innecesarios.</p>
        <h3 className="text-xl font-semibold text-sky-700 pt-2">Criterios para un BRUE de Bajo Riesgo:</h3>
        <p>Para que un médico considere un BRUE como de 'bajo riesgo', el bebé debe cumplir con TODOS estos requisitos:</p>
        <ul className="list-disc list-inside space-y-2 pl-4">
            <li>Tener más de <strong>60 días</strong> de vida.</li>
            <li>Haber nacido a término (no muy prematuro).</li>
            <li>El evento duró <strong>menos de 1 minuto</strong>.</li>
            <li>Es la <strong>primera vez</strong> que ocurre.</li>
            <li>No necesitó reanimación cardiopulmonar (RCP) por parte de un profesional médico.</li>
            <li>El examen físico y la historia clínica no muestran nada preocupante.</li>
        </ul>
        <p>Si un bebé cumple con todo esto, las guías recomiendan educar a los padres, ofrecerles entrenamiento en RCP y, quizás, un breve periodo de monitorización. No se recomiendan análisis de sangre, radiografías o estudios complejos de rutina.</p>
    </div>
    ),
    summary: "Este módulo explica qué es un BRUE y cómo los médicos lo clasifican. Un BRUE de 'bajo riesgo' ocurre en bebés mayores de 60 días, dura menos de un minuto, es el primer episodio y no requiere RCP. Para estos casos, se prioriza la educación sobre las pruebas invasivas.",
    quiz: [
      {
        questionText: "¿Cuál es una característica clave para clasificar un BRUE como de bajo riesgo?",
        options: ["El bebé tiene menos de 30 días", "El evento duró 5 minutos", "Es el primer episodio de este tipo", "El bebé nació prematuro"],
        correctAnswerIndex: 2,
        explanation: "Que sea el primer y único evento es un criterio fundamental para considerar un BRUE como de bajo riesgo."
      },
      {
        questionText: "Un bebé debe ser mayor de _______ para ser considerado de bajo riesgo en un BRUE.",
        options: ["15 días", "30 días", "45 días", "60 días"],
        correctAnswerIndex: 3,
        explanation: "La edad es un factor importante. Los bebés mayores de 60 días se consideran de menor riesgo."
      },
      {
        questionText: "¿Qué acción NO se recomienda de forma rutinaria para un bebé con un BRUE de bajo riesgo?",
        options: ["Educar a los cuidadores", "Realizar análisis de sangre y radiografías", "Ofrecer entrenamiento de RCP", "Observar al bebé brevemente"],
        correctAnswerIndex: 1,
        explanation: "Las guías de la AAP desaconsejan las pruebas exhaustivas y rutinarias (sangre, radiografías, etc.) para los BRUE de bajo riesgo, ya que rara vez revelan un problema."
      },
      {
        questionText: "¿Qué situación clasificaría un BRUE como de 'alto riesgo'?",
        options: ["El evento duró 20 segundos", "El bebé tiene 4 meses", "Es el segundo evento que ha tenido el bebé", "La madre se asustó mucho"],
        correctAnswerIndex: 2,
        explanation: "Un evento recurrente (que no es el primero) automáticamente saca al bebé de la categoría de bajo riesgo y requiere una investigación más a fondo."
      },
      {
        questionText: "Si un evento tiene una causa obvia (ej: el bebé se atragantó con leche), ¿se considera un BRUE?",
        options: ["Sí, siempre", "Solo si el bebé se puso azul", "No, por definición un BRUE es 'inexplicado'", "Sí, pero de bajo riesgo"],
        correctAnswerIndex: 2,
        explanation: "La 'U' en BRUE significa 'Unexplained' (Inexplicado). Si se encuentra una causa, el evento se diagnostica y trata según esa causa, no como un BRUE."
      },
    ]
  },
  {
    title: "Módulo 3: Recomendaciones para un Sueño Seguro",
    content: (
       <div className="space-y-4 text-gray-700">
        <p>Esta es la parte más importante para todos los cuidadores. Las recomendaciones para un sueño seguro han demostrado reducir drásticamente el riesgo de SIDS y otras muertes relacionadas con el sueño. Se basan en crear un ambiente seguro para el bebé cada vez que duerme, ya sea de noche o en una siesta.</p>
        <h3 className="text-xl font-semibold text-sky-700 pt-2">Los ABC del Sueño Seguro:</h3>
        <ul className="list-disc list-inside space-y-3 pl-4">
            <li><strong>A - Alone (Solo):</strong> El bebé debe dormir solo en su cuna, moisés o corral. Sin padres, hermanos o mascotas en la misma superficie para dormir.</li>
            <li><strong>B - Back (Boca arriba):</strong> Siempre acuesta a tu bebé boca arriba para dormir. Esta es la recomendación más efectiva. Una vez que pueden girar por sí mismos en ambas direcciones, no es necesario volver a colocarlos boca arriba si se giran mientras duermen.</li>
            <li><strong>C - Crib (En una cuna segura):</strong> El bebé debe dormir en una superficie firme y plana, como un colchón de cuna con una sábana ajustable. La cuna debe estar vacía: sin almohadas, mantas sueltas, peluches, protectores de cuna (bumpers) ni otros objetos blandos.</li>
        </ul>
        <h3 className="text-xl font-semibold text-sky-700 pt-2">Otras recomendaciones clave:</h3>
         <ul className="list-disc list-inside space-y-2 pl-4">
            <li><strong>Compartir habitación, no cama:</strong> Se recomienda que el bebé duerma en su propia cuna en la habitación de los padres durante al menos los primeros 6 meses.</li>
            <li><strong>Amamantar:</strong> La lactancia materna está asociada con un menor riesgo de SIDS.</li>
            <li><strong>Uso del chupete:</strong> Ofrecer un chupete a la hora de la siesta y al acostarse puede reducir el riesgo de SIDS.</li>
            <li><strong>Evitar el sobrecalentamiento:</strong> Viste al bebé con ropa ligera y mantén la habitación a una temperatura cómoda. No cubras su cabeza.</li>
            <li><strong>Evitar el humo:</strong> No fumes durante el embarazo ni permitas que nadie fume cerca de tu bebé.</li>
        </ul>
    </div>
    ),
    summary: "Este módulo detalla las prácticas esenciales para un sueño seguro que reducen el riesgo de SIDS. La regla principal es 'ABC': el bebé debe dormir Solo (Alone), Boca arriba (Back), y en una Cuna segura (Crib). Otras medidas incluyen compartir la habitación (no la cama), amamantar y usar chupete.",
    quiz: [
      {
        questionText: "¿Cuál es la posición más segura para que duerma un bebé?",
        options: ["Boca abajo", "De lado", "Boca arriba", "En un columpio"],
        correctAnswerIndex: 2,
        explanation: "Poner al bebé a dormir boca arriba (supino) para cada sueño es la recomendación más importante y efectiva para reducir el riesgo de SIDS."
      },
      {
        questionText: "¿Qué objetos deben estar en la cuna del bebé mientras duerme?",
        options: ["Una manta suave y un peluche", "Una almohada y protectores de cuna", "Nada más que el bebé con una sábana ajustable", "Un posicionador para mantenerlo de lado"],
        correctAnswerIndex: 2,
        explanation: "La cuna debe estar completamente despejada para reducir los riesgos de asfixia y estrangulamiento. Solo el bebé sobre un colchón firme con una sábana bien ajustada."
      },
      {
        questionText: "¿Qué significa 'compartir habitación pero no cama'?",
        options: ["El bebé duerme en la cama de los padres con una barrera", "El bebé duerme en su propia cuna o moisés en la misma habitación que los padres", "Los padres se turnan para dormir en la habitación del bebé", "El bebé duerme en una cuna pegada a la cama de los padres (side-sleeper)"],
        correctAnswerIndex: 1,
        explanation: "Esta práctica reduce el riesgo de SIDS hasta en un 50%. Permite supervisar al bebé de cerca mientras mantiene su propio espacio seguro para dormir."
      },
      {
        questionText: "¿Cuál de las siguientes acciones puede ayudar a reducir el riesgo de SIDS?",
        options: ["Sobreabrigar al bebé para que no pase frío", "Darle al bebé un poco de cereal en el biberón para que duerma más", "Ofrecer un chupete para las siestas y la noche", "Usar un monitor de apnea en casa"],
        correctAnswerIndex: 2,
        explanation: "Aunque el mecanismo no se comprende del todo, los estudios muestran consistentemente que el uso del chupete se asocia con un riesgo reducido de SIDS."
      },
      {
        questionText: "Según la regla 'ABC del Sueño Seguro', la 'A' significa:",
        options: ["Acostado", "Atento", "Arropado", "Alone (Solo)"],
        correctAnswerIndex: 3,
        explanation: "'A' es por 'Alone' (Solo), lo que significa que el bebé debe dormir en su propio espacio sin compartir la superficie con nadie."
      },
    ]
  },
];
