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
        questionText: "Un lactante de 3 meses es traído a urgencias. Los padres reportan un episodio de 30 segundos de cianosis perioral y respiración irregular mientras estaba en su portabebé. Al llegar, el bebé está alerta, con signos vitales normales y examen físico sin hallazgos. ¿Cuál es el diagnóstico más preciso?",
        options: ["ALTE, requiere ingreso para monitorización", "BRUE de bajo riesgo, considerar alta con seguimiento", "Un evento explicado por la posición, no es un BRUE", "SIDS inminente, requiere estudio completo"],
        correctAnswerIndex: 2,
        explanation: "Un evento con un desencadenante claro (en este caso, la posición en el portabebé que puede causar obstrucción posicional) no cumple los criterios de 'inexplicado' para un BRUE. El manejo se enfoca en la causa, no en el algoritmo de BRUE."
      },
      {
        questionText: "En la investigación de un lactante fallecido súbitamente en su cuna, se encuentra que dormía boca abajo sobre un colchón blando con varias mantas. La autopsia no revela una causa anatómica clara. ¿Cómo se clasificaría esta muerte con mayor precisión?",
        options: ["SIDS (SMSL), ya que no hay causa anatómica", "Muerte por asfixia accidental", "SUID, sin poder especificar entre SIDS o asfixia", "BRUE fatal"],
        correctAnswerIndex: 1,
        explanation: "Aunque la autopsia no muestre una causa, la presencia de múltiples factores de riesgo para asfixia (posición prona, superficie blanda, ropa de cama suelta) hace que la asfixia accidental sea la causa más probable y específica, en lugar de SIDS, que es un diagnóstico de exclusión sin factores de riesgo externos claros."
      },
      {
        questionText: "El cambio de terminología de ALTE a BRUE en 2016 por la AAP se basó principalmente en:",
        options: ["El descubrimiento de un nuevo marcador genético.", "La necesidad de una definición más específica para estratificar el riesgo y guiar el manejo.", "La presión de las compañías de seguros para reducir las hospitalizaciones.", "Un aumento en la incidencia de eventos inexplicados."],
        correctAnswerIndex: 1,
        explanation: "La definición de ALTE era demasiado amplia y subjetiva ('alarmante para el observador'), lo que llevaba a una gran variabilidad en el manejo. BRUE se creó con criterios objetivos para estratificar mejor a los pacientes en bajo y alto riesgo, evitando así hospitalizaciones y estudios innecesarios en el grupo de bajo riesgo."
      },
      {
        questionText: "¿Cuál de los siguientes escenarios describe correctamente una diferencia epidemiológica clave entre SIDS y BRUE?",
        options: ["Ambos tienen un pico de incidencia a los 9 meses de edad.", "El SIDS está fuertemente asociado a eventos previos de BRUE.", "El pico de incidencia del SIDS es entre los 2-4 meses, mientras que los BRUE son más comunes en lactantes más jóvenes (<2 meses).", "Ambos son más comunes en lactantes alimentados con fórmula."],
        correctAnswerIndex: 2,
        explanation: "El SIDS tiene un pico de incidencia bien establecido entre los 2 y 4 meses. Los BRUE, aunque pueden ocurrir hasta el año, son más frecuentes en los primeros dos meses de vida. Crucialmente, los estudios no han demostrado que un BRUE sea un factor de riesgo para SIDS."
      },
      {
        questionText: "Un lactante presenta un episodio de hipotonía y palidez que dura 20 segundos y se resuelve espontáneamente. El examen físico es normal. Para que este evento sea clasificado como BRUE, ¿qué condición es indispensable?",
        options: ["Que los padres lo describan como 'potencialmente mortal'.", "Que el evento ocurra durante el sueño.", "Que no se identifique ninguna etiología subyacente tras una historia y examen físico adecuados.", "Que se realice una polisomnografía para descartar apnea central."],
        correctAnswerIndex: 2,
        explanation: "La 'U' en BRUE significa 'Unexplained' (Inexplicado). La esencia de la definición es que, después de una evaluación clínica apropiada, no se puede determinar una causa que explique el episodio. Si se encuentra una causa (ej. reflujo, convulsión), se diagnostica y maneja esa condición."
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
            <li>Haber nacido a las ≥32 semanas de gestación y tener una edad postconcepcional de ≥45 semanas.</li>
            <li>El evento duró <strong>menos de 1 minuto</strong>.</li>
            <li>Es la <strong>primera vez</strong> que ocurre.</li>
            <li>No necesitó reanimación cardiopulmonar (RCP) por parte de un profesional médico.</li>
            <li>El examen físico y la historia clínica no muestran nada preocupante.</li>
        </ul>
        <p>Si un bebé cumple con todo esto, las guías recomiendan educar a los padres, ofrecerles entrenamiento en RCP y, quizás, un breve periodo de monitorización. No se recomiendan análisis de sangre, radiografías o estudios complejos de rutina.</p>
    </div>
    ),
    summary: "Este módulo explica qué es un BRUE y cómo los médicos lo clasifican. Un BRUE de 'bajo riesgo' ocurre en bebés que cumplen criterios estrictos de edad, gestación, y características del evento. Para estos casos, se prioriza la educación sobre las pruebas invasivas.",
    quiz: [
      {
        questionText: "Lactante de 70 días, nacido a las 38 semanas, presenta un primer episodio de cianosis de 45 segundos. No requirió RCP. El examen físico es normal. Según las guías de la AAP, ¿cuál es el manejo más apropiado?",
        options: ["Ingreso hospitalario para polisomnografía y EEG.", "Realizar hemograma, electrolitos, PCR y hemocultivo de forma rutinaria.", "Considerar un ECG de 12 derivaciones y un breve periodo de observación con pulsioximetría.", "Dar de alta inmediatamente sin estudios adicionales."],
        correctAnswerIndex: 2,
        explanation: "Este paciente cumple todos los criterios de un BRUE de bajo riesgo. Las guías de la AAP desaconsejan pruebas de laboratorio o de imagen rutinarias. Sin embargo, recomiendan 'considerar' un ECG (por arritmias como QT largo) y pertussis, además de un breve periodo de monitorización para tranquilidad y observación."
      },
      {
        questionText: "Un lactante de 2 meses, nacido a las 34 semanas de gestación (edad postconcepcional actual de 42 semanas), es traído por un BRUE. ¿Por qué este paciente NO cumple los criterios de bajo riesgo?",
        options: ["Por ser menor de 60 días.", "Porque el evento duró más de un minuto.", "Porque nació con <32 semanas de gestación.", "Porque su edad postconcepcional es <45 semanas."],
        correctAnswerIndex: 3,
        explanation: "Para ser de bajo riesgo, el lactante debe haber nacido a las ≥32 semanas Y tener una edad postconcepcional (o corregida) de ≥45 semanas. Aunque cumple el primer criterio, su edad postconcepcional es de solo 42 semanas, lo que lo clasifica como de mayor riesgo."
      },
      {
        questionText: "Durante la evaluación de un BRUE, ¿qué hallazgo en la historia clínica clasificaría inmediatamente al paciente como de alto riesgo, requiriendo una investigación más profunda?",
        options: ["El bebé recibe lactancia materna exclusiva.", "El evento ocurrió mientras el bebé estaba despierto.", "Hay un hermano que tuvo un BRUE de bajo riesgo.", "Historia familiar de muerte súbita inexplicada en un familiar de primer grado."],
        correctAnswerIndex: 3,
        explanation: "Una historia familiar de muerte súbita (SIDS, arritmias hereditarias) es una 'bandera roja' importante que sitúa al paciente en la categoría de alto riesgo, ya que aumenta la sospecha de condiciones genéticas subyacentes."
      },
      {
        questionText: "Un padre informa que realizó '2 insuflaciones boca a boca' a su bebé de 3 meses durante un episodio de palidez. El bebé se recuperó en 30 segundos. El padre no tiene formación médica. ¿Cómo impacta esta acción en la estratificación del riesgo del BRUE?",
        options: ["Se considera RCP por un profesional, es de alto riesgo.", "Es irrelevante si el evento duró menos de un minuto.", "No se considera RCP por un 'profesional médico', por lo que no excluye por sí solo el bajo riesgo.", "Indica que el evento fue severo y requiere ingreso inmediato."],
        correctAnswerIndex: 2,
        explanation: "Las guías de la AAP especifican que la necesidad de RCP debe ser 'por un profesional médico entrenado'. Las maniobras de reanimación realizadas por un cuidador sin formación no clasifican automáticamente el evento como de alto riesgo, aunque la descripción detallada del evento sigue siendo crucial."
      },
      {
        questionText: "En el manejo de un lactante que cumple los criterios de BRUE de bajo riesgo, la decisión de dar el alta debe incluir una discusión compartida con los padres. ¿Cuál es el componente más importante de esta conversación?",
        options: ["Prescribir un monitor de apnea domiciliario para reducir el riesgo de SIDS.", "Enfatizar que el riesgo de un evento adverso grave es extremadamente bajo (<1%).", "Advertir que la recurrencia es muy probable y deben volver a urgencias.", "Recomendar cambiar la fórmula por una hipoalergénica."],
        correctAnswerIndex: 1,
        explanation: "La toma de decisiones compartida es clave. Es fundamental educar a los padres sobre la naturaleza benigna del BRUE de bajo riesgo y comunicar que el riesgo de un resultado adverso grave posterior es muy bajo. Esto ayuda a aliviar la ansiedad y a tomar una decisión informada sobre el alta segura."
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
        questionText: "Unos padres te consultan preocupados porque su bebé de 5 meses ha aprendido a girar de boca arriba a boca abajo, pero no al revés. ¿Cuál es la recomendación correcta según la AAP?",
        options: ["Deben usar posicionadores para evitar que gire.", "Deben despertarse cada hora para volver a ponerlo boca arriba.", "Pueden dejarlo en la posición que adopte, siempre que la cuna esté despejada y lo hayan acostado inicialmente boca arriba.", "El bebé debe dormir en un arnés especial hasta que aprenda a girar en ambas direcciones."],
        correctAnswerIndex: 2,
        explanation: "La AAP indica que una vez que un bebé puede girar consistentemente de supino a prono, puede permanecer en esa posición si él mismo la adopta. La clave es que siempre se le acueste inicialmente boca arriba y que el entorno de sueño esté libre de objetos blandos."
      },
      {
        questionText: "El 'modelo de triple riesgo' del SIDS postula que la interacción de tres factores conduce al evento. ¿Cuál de las siguientes opciones describe mejor cómo las prácticas de sueño seguro mitigan este riesgo?",
        options: ["Modifican la vulnerabilidad intrínseca del lactante, como una disfunción del tronco encefálico.", "Evitan los estresores exógenos, como la obstrucción de la vía aérea por dormir boca abajo o con ropa de cama blanda.", "Aceleran el paso por el período de desarrollo crítico (2-4 meses).", "Alteran la respuesta de despertar del bebé para que sea más sensible."],
        correctAnswerIndex: 1,
        explanation: "El modelo incluye: 1) un lactante vulnerable, 2) un período de desarrollo crítico y 3) un estresor exógeno. No podemos cambiar los dos primeros factores, pero las recomendaciones de sueño seguro (dormir boca arriba, cuna vacía) están diseñadas específicamente para eliminar los estresores externos que pueden desencadenar un evento fatal en un bebé vulnerable."
      },
      {
        questionText: "Unos padres te informan que practican el colecho (bed-sharing) con su bebé de 2 meses. El padre es fumador (fuma fuera de casa) y la madre tomó una copa de vino. ¿Cuál es el factor de riesgo MÁS ALTO para SIDS en esta situación?",
        options: ["El colecho en sí mismo.", "El tabaquismo paterno.", "El consumo de alcohol materno.", "La combinación de colecho con tabaquismo parental o consumo de alcohol."],
        correctAnswerIndex: 3,
        explanation: "Si bien el colecho, el tabaquismo y el alcohol son factores de riesgo independientes, la combinación de colecho con el consumo de alcohol o el tabaquismo de los padres aumenta el riesgo de SIDS de forma multiplicativa (hasta 10-15 veces o más), creando una situación de peligro extremo."
      },
      {
        questionText: "Al aconsejar sobre el uso del chupete para reducir el riesgo de SIDS, ¿qué recomendación es fundamental para la seguridad?",
        options: ["Se debe volver a colocar el chupete en la boca del bebé cada vez que se caiga durante la noche.", "El chupete no debe estar sujeto a la ropa del bebé ni colgado alrededor de su cuello.", "Se debe untar el chupete con miel para fomentar su aceptación en bebés amamantados.", "Solo se deben usar chupetes de una marca específica aprobada por la AAP."],
        correctAnswerIndex: 1,
        explanation: "La seguridad es primordial. Las cuerdas, cintas o cadenas para sujetar el chupete representan un grave riesgo de estrangulamiento y deben evitarse siempre. Es la recomendación de seguridad más importante asociada al uso del chupete."
      },
      {
        questionText: "Respecto a los productos comerciales para el sueño infantil (nidos, cojines posicionadores, hamacas inclinadas), ¿cuál es la postura de la AAP?",
        options: ["Los recomienda si tienen certificación de seguridad del fabricante.", "Son seguros si se usan bajo supervisión directa de los padres.", "No se recomiendan para el sueño, ya que no cumplen con las normas de seguridad de las cunas y aumentan el riesgo de asfixia.", "Son una alternativa segura a la cuna para bebés con reflujo."],
        correctAnswerIndex: 2,
        explanation: "La AAP desaconseja firmemente el uso de cualquier producto que no sea una cuna, moisés o corral que cumpla con los estándares de seguridad federales. Las superficies blandas e inclinadas aumentan el riesgo de que el bebé ruede a una posición que obstruya su vía aérea o quede atrapado."
      },
    ]
  },
];