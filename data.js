/* Actividades originales, adaptadas a Inglés Profesional de FP. */
const UNITS=[
{id:1,title:"Crafting your professional profile",es:"Perfil profesional",grammar:"Present simple / continuous · Past simple / continuous",source:"IT01.1, Crafting your professional profile",sections:[
["Present simple","Hábitos, hechos y rutinas. I work; he works. Negativa: don't / doesn't + infinitivo. Pregunta: Do / Does + sujeto + infinitivo.","She designs metal parts. Does she design metal parts?"],
["Present continuous","Acciones que están ocurriendo ahora o situaciones temporales. am / is / are + verbo -ing. Las preguntas invierten el auxiliar.","They are checking the drawing. Are they checking it?"],
["Past simple","Acciones terminadas en el pasado. Regulares: -ed; irregulares: went, made, took. Negación y preguntas: didn't / did + infinitivo.","We measured the shaft yesterday. Did you measure it?"],
["Past continuous","Acción en curso en un momento del pasado. was / were + -ing. Se combina con past simple para una interrupción.","I was drawing the part when the phone rang."],
["CV and cover letter","CV: datos de contacto, perfil, formación, experiencia (más reciente primero), competencias y logros. Carta: saludo, puesto solicitado, interés, experiencia relevante, cierre formal.","I am writing to apply for the position of CAD technician."]]},
{id:2,title:"Mastering the job interview",es:"Entrevista de trabajo",grammar:"Present perfect · since / for · ever / never / yet / already",source:"IT01.2, Mastering the job interview",sections:[
["Present perfect","have / has + participio pasado. Experiencia hasta ahora, resultado presente o periodo aún abierto. No usar con un momento pasado terminado como yesterday.","I have worked with CAD software. She has completed the project."],
["Since and for","Since indica el punto de inicio; for, la duración. Ever y never se usan para experiencias. Yet, normalmente en preguntas y negativas; already indica algo que ya ocurrió.","I have worked here since 2023 / for three years."],
["Past simple vs present perfect","Past simple: cuándo ocurrió un hecho terminado. Present perfect: experiencia o impacto actual sin precisar un pasado terminado.","I finished the drawing yesterday. I have finished the drawing (ya está listo)."],
["Job adverts and interview","Job title, duties, requirements, qualifications, experience, salary and benefits. Prepara ejemplos reales de habilidades; contesta con frases claras.","What experience do you have with CNC machines? I have completed a workshop course."]]},
{id:3,title:"Exchanging written messages",es:"Mensajes escritos",grammar:"Future: will · be going to · present continuous",source:"IT02.1, Exchanging written messages",sections:[
["Will","Decisiones espontáneas, promesas, ofertas y predicciones basadas en opiniones. will + infinitivo (sin to). Negación: won't.","I will send you the drawing now."],
["Be going to","Planes o intenciones ya decididos; predicciones con indicios presentes. am/is/are going to + infinitivo.","We are going to order new tools next week."],
["Present continuous futuro","Acuerdos concertados con fecha, hora o lugar. am/is/are + -ing. Present simple también puede expresar horarios establecidos.","I am meeting the supplier at 10 tomorrow."],
["Formal and informal messages","Correo formal: asunto, saludo, motivo, detalles, petición, despedida y firma. Correo formal evita jerga; mensajería instantánea puede ser más breve.","Dear Ms Smith, could you please confirm the delivery date? Kind regards, Alex."]]},
{id:4,title:"Engaging in oral communication",es:"Comunicación oral",grammar:"Questions · zero, first, second and third conditionals",source:"IT02.2, Engaging in oral communication",sections:[
["Questions","Wh-words: what (qué), where (dónde), when (cuándo), who (quién), why (por qué), how (cómo). Con verbos normales: wh + do/does/did + sujeto + base. Con be: wh + be + sujeto. Si who es sujeto, no se añade do.","Where does she work? Who designed this part?"],
["Zero conditional","If + present simple, present simple. Hechos generales y rutinas.","If metal gets hot, it expands."],
["First conditional","If + present simple, will + infinitivo. Situaciones futuras posibles.","If we finish today, we will ship the parts tomorrow."],
["Second conditional","If + past simple, would + infinitivo. Hipótesis poco probable o imaginaria en presente/futuro.","If we had more time, we would redesign the component."],
["Third conditional","If + past perfect (had + participio), would have + participio. Hipótesis del pasado que ya no pueden cambiarse.","If we had checked the drawing, we would have found the error."],
["Telephone calls","Identifícate, pregunta por alguien, confirma información, pide repetir y deja recado. Deletrear nombres y confirmar números ayuda a evitar malentendidos.","Could you put me through to the design department, please?"]]},
{id:5,title:"Giving and asking for advice and instructions",es:"Consejos e instrucciones",grammar:"Modal verbs · imperative · sequence markers",source:"IT03.1, Giving and asking for advice and instructions",sections:[
["Advice","Should / shouldn't + infinitivo: consejo. Could + infinitivo: sugerencia o posibilidad. Why don't you + infinitivo?; If I were you, I would…","You should check the dimensions before approving the drawing."],
["Ability and permission","Can/could + infinitivo: capacidad, posibilidad y petición (could suele ser más cortés). May: permiso o posibilidad.","Could you send me the specification, please?"],
["Obligation and prohibition","Must / have to: obligación. Mustn't: prohibición. Don't have to / needn't: no es necesario. Los modales no llevan -s ni to (excepto expresiones como have to).","You must follow the workshop rules. You don't have to print the email."],
["Imperative and instructions","Imperativo: infinitivo sin sujeto; negativo: don't + infinitivo. Secuencia: first, next, then, after that, finally. Los ejercicios son lingüísticos, no instrucciones reales de operación.","First, read the instructions. Then, check the drawing. Finally, report the result."],
["Idiomatic language","On the same page = estar de acuerdo; get the ball rolling = iniciar; back to square one = volver al punto inicial; a piece of cake = muy fácil (informal).","Let's get the ball rolling on the new project."]]},
{id:6,title:"Dealing with complaints",es:"Reclamaciones",grammar:"Passive voice · professional complaint language",source:"IT03.2, Dealing with complaints",sections:[
["Passive voice","Sujeto que recibe la acción + be en el tiempo correcto + participio. Present: is/are made. Past: was/were made. Future: will be made. Perfect: has/have been made. Modal: must be made.","Active: They inspect the parts. Passive: The parts are inspected."],
["When to use passive","Se destaca el objeto, resultado o proceso, cuando no importa quién realizó la acción. El agente es opcional: by + agente.","The package was damaged during transport."],
["Making a complaint","Identifica el problema, datos del pedido, consecuencia y solución esperada. Mantén tono cortés y claro.","I am writing to complain about the damaged shipment. I would appreciate a replacement."],
["Responding to complaints","Reconoce el problema, pide disculpas, explica solución y plazo sin inventar información.","We apologise for the inconvenience. We will look into the issue and contact you shortly."]]},
{id:7,title:"Understanding company policies and safety guides",es:"Normas y seguridad",grammar:"Comparatives and superlatives · workplace documents",source:"IT04.1, Understanding company policies and safety guides",sections:[
["Comparatives","Adjetivos cortos: -er + than (small → smaller). Terminados en consonante-y: -ier. Largos: more + adjetivo + than. Irregulares: good → better; bad → worse.","This component is lighter than the old one."],
["Superlatives","Cortos: the + -est; largos: the most + adjetivo. good → the best; bad → the worst. No sumes more y -er.","This is the most accurate measuring instrument in the workshop."],
["Company documentation","Policies: reglas generales. Procedures: pasos. Guidelines: recomendaciones. Reports: informes. Manuals: manuales. Safety data sheet: ficha de datos de seguridad.","Read the manual and follow the company's safety policy."],
["PPE and ergonomics","PPE = personal protective equipment. Safety glasses, safety boots, hearing protection, face shield. Ergonomics: adaptar tareas y puestos al trabajador. El vocabulario no sustituye formación ni procedimientos reales.","The operator reads the risk assessment before starting work."]]}
];
const EX_RAW={
1:`
g|She __ (design) mechanical parts every week.|designs|Rutina; tercera persona del singular: -s.
g|They __ (work) in a metal workshop.|work|Present simple; they + infinitivo.
g|Our supplier __ (not deliver) on Sundays.|does not deliver/doesn't deliver|Does not + verbo base.
g|I __ (not use) CAD every day.|do not use/don't use|I + do not + infinitivo.
g|__ your colleague work with steel? (do)|Does|Does con tercera persona singular.
g|Where __ you work? (do)|do|Do + sujeto + verbo base.
g|Listen! The phone __ (ring).|is ringing|'Listen' indica una acción ahora.
g|We __ (check) the dimensions right now.|are checking|Are + -ing.
g|I __ (prepare) my CV at the moment.|am preparing|I am + -ing.
g|She __ (not work) today; she is on leave.|is not working/isn't working|Negación del presente continuo.
g|__ they reviewing the drawing now? (be)|Are|Inversión del verbo be para preguntar.
g|The technician __ (repair) the machine yesterday.|repaired|Yesterday indica pasado terminado.
g|I __ (make) a model last week.|made|Make → made (irregular).
g|We __ (go) to a job fair on Monday.|went|Go → went (irregular).
g|He __ (not finish) the task yesterday.|did not finish/didn't finish|Did not + verbo base.
g|__ you send the email yesterday? (do)|Did|Did + infinitivo.
g|I __ (draw) a part when my colleague called.|was drawing|Acción en curso en pasado, interrumpida.
g|They __ (test) the prototype at 9 yesterday.|were testing|They were + -ing.
g|While I was reading, the phone __ (ring).|rang|Acción puntual pasada: ring → rang.
g|She was checking the CAD file when the computer __ (stop).|stopped|Pasado simple; stop → stopped.
g|Yesterday, he __ (take) three measurements.|took|Take → took.
g|He usually __ (study) English after work.|studies|Consonante + y: studies.
p|I am writing to apply __ the position of CAD technician. (preposition)|for|Apply for a position; solicitar un puesto.
p|My CV includes my work __ and qualifications. (experiencia)|experience|Work experience = experiencia laboral.
p|Please find my CV __ to this email. (adjunto)|attached|Attached = adjunto.
p|I look forward to __ from you. (hear)|hearing|After look forward to, use -ing.
t|Transform into a question: They were playing tennis.|Were they playing tennis?|En past continuous, invierte were y sujeto.
t|Transform into a question: She works in Bilbao.|Does she work in Bilbao?|Does + sujeto + verbo base.
t|Transform into a negative: He repaired the machine.|He did not repair the machine/He didn't repair the machine|Did not + verbo base.
t|Transform into a question: You are designing a new part.|Are you designing a new part?|Invierte are y sujeto.
`,
2:`
g|I __ (work) with CAD since 2023.|have worked|Have + participio; since marca inicio.
g|She __ (finish) the report already.|has finished|Has + participio con she.
g|We __ (not receive) the parts yet.|have not received/haven't received|Have not + participio.
g|__ you ever used a milling machine? (have)|Have|Have + sujeto + participio.
g|He has never __ (operate) a lathe.|operated|Never + participio.
g|I have __ (see) this type of drawing before.|seen|See → seen (participio).
g|They have __ (make) several prototypes.|made|Make → made.
g|She has __ (write) a cover letter.|written|Write → written.
g|We have __ (take) five measurements.|taken|Take → taken.
g|He has __ (go) to the supplier's office; he will be back later.|gone|Gone indica que todavía no ha vuelto.
g|I have studied English __ two years. (since/for)|for|For + duración.
g|She has worked here __ January. (since/for)|since|Since + punto de inicio.
g|Have you finished the drawing __? (yet/already — esperar que se termine)|yet|Yet se suele usar en preguntas sobre tareas pendientes.
g|I have __ sent the report. (ya)|already|Already indica acción ya completada.
g|They have __ visited a factory. (nunca)|never|Never expresa que no se ha vivido la experiencia.
g|She __ (complete) the course last June.|completed|Last June: pasado terminado.
g|I __ (buy) the caliper yesterday.|bought|Yesterday: past simple.
g|He __ (not be) to London so far.|has not been/hasn't been|So far conecta con el presente.
g|We __ (know) our supervisor for five years.|have known|Present perfect con duración.
g|I __ (meet) the client two days ago.|met|Ago: pasado terminado.
p|The job __ describes the duties of the position. (descripción)|description|Job description = descripción del puesto.
p|A job applicant needs relevant __. (competencias)|skills|Skills = competencias/habilidades.
p|What are your main __? (fortalezas)|strengths|Strengths = puntos fuertes.
p|I am interested __ this job. (preposition)|in|Interested in.
p|I am looking __ a position in mechanical design. (preposition)|for|Look for = buscar.
t|Transform into a question: She has completed the training.|Has she completed the training?|Have/has se invierte para preguntar.
t|Make it negative: I have used this software.|I have not used this software/I haven't used this software|Have not + participio.
t|Translate: Nunca he utilizado un torno. (use / lathe)|I have never used a lathe/I've never used a lathe|Experiencia: present perfect, never.
`,
3:`
g|I have just decided: I __ (send, will) the email now.|will send|Will para decisión espontánea.
g|I think the delivery __ (arrive, will) tomorrow.|will arrive|Predicción basada en opinión.
g|Don't worry. We __ (help, will) you.|will help|Will para ofrecer ayuda.
g|I promise I __ (not forget, will) the meeting.|will not forget/won't forget|Won't = will not.
g|__ you send the CAD file, please? (will)|Will|Will + sujeto + verbo base.
g|We have already decided: we __ (order, going to) more steel.|are going to order|Plan decidido: be going to.
g|Look at those dark clouds! It __ (rain, going to).|is going to rain|Predicción basada en indicios.
g|I __ (visit, going to) the supplier next week. It is my plan.|am going to visit|Intención: I am going to.
g|She __ (not attend, going to) the course.|is not going to attend/isn't going to attend|Negación con be.
g|__ they going to replace the component? (be)|Are|Are + sujeto + going to.
g|I __ (meet, present continuous) the customer at 11 tomorrow; it is booked.|am meeting|Acuerdo futuro concertado.
g|We __ (leave, present continuous) for Madrid on Friday; tickets are booked.|are leaving|Present continuous para plan concertado.
g|The train __ (leave, present simple) at 8:30 tomorrow.|leaves|Horarios programados.
g|Once I receive the drawing, I __ (check, will) it.|will check|Future: will en la oración principal.
g|Tomorrow at 10, she __ (meet, present continuous) the client; appointment confirmed.|is meeting|Present continuous para cita.
p|Could you please confirm the delivery __? (fecha)|date|Delivery date = fecha de entrega.
p|Please find __ the revised specification. (adjunto)|attached|Please find attached = se adjunta.
p|Dear Mr Brown, I am writing __ request information. (preposition)|to|To + infinitivo indica propósito.
p|Thank you __ your email. (preposition)|for|Thank you for + sustantivo.
p|I look forward to your __. (respuesta)|reply/response|Reply/response = respuesta.
p|Could you send me the __? (factura)|invoice|Invoice = factura.
p|The email __ line should be concise. (asunto)|subject|Subject line = asunto.
p|Please let me __ if you need more details. (verbo saber)|know|Let me know = avísame.
p|Best __, (despedida cordial)|regards|Best regards = saludos.
t|Translate: Te enviaré el plano mañana. (will / drawing)|I will send you the drawing tomorrow/I'll send you the drawing tomorrow|Will + send.
t|Make it negative: She will attend the meeting.|She will not attend the meeting/She won't attend the meeting|Will not + infinitivo.
t|Transform into a question: They are going to order steel.|Are they going to order steel?|Invierte are y sujeto.
t|Translate: Vamos a comprar un torno. (going to / lathe)|We are going to buy a lathe/We're going to buy a lathe|Be going to para plan.
`,
4:`
g|__ does your colleague work? In Bilbao. (dónde)|Where|Where = dónde.
g|__ designed this part? My colleague did. (quién)|Who|Who sujeto no lleva do.
g|__ time does the meeting start? (qué)|What|What time = a qué hora.
g|__ did you send the file? Yesterday. (cuándo)|When|When = cuándo.
g|__ is the machine stopped? Because it needs inspection. (por qué)|Why|Why = por qué.
g|__ many parts are in the box? (cuántas)|How|How many + nombre contable plural.
g|If metal gets hot, it __ (expand; zero conditional).|expands|Hecho general: present simple.
g|If you press this button on the simulator, the light __ (turn; zero conditional) on.|turns|Zero: if + present, present.
g|If we finish early, we __ (send; first conditional) the parts today.|will send|First: will + infinitivo.
g|If the supplier __ (call; first conditional), I will answer.|calls|If + present simple.
g|If it __ (rain; first conditional), we will stay inside.|rains|No will en la cláusula if normal.
g|If I had more time, I __ (study; second conditional) English.|would study|Second: would + infinitivo.
g|If she __ (have; second conditional) a car, she would drive to work.|had|If + past simple.
g|If I __ (be; second conditional) you, I would read the manual.|were|If I were you expresa consejo.
g|If we __ (check; third conditional) the drawing, we would have found the mistake.|had checked|If + had + participio.
g|If I had left earlier, I __ (catch; third conditional) the train.|would have caught|Would have + participio.
g|If they __ (use; third conditional) the correct file, the error would not have occurred.|had used|Tercer condicional: had + participio.
p|Could I __ to the design manager, please? (hablar)|speak|Speak to = hablar con.
p|Could you __ the last number, please? (repetir)|repeat|Pedir repetir con cortesía.
p|Can I __ a message? (take, tomar)|take|Take a message = tomar un recado.
p|Please hold the __. (línea telefónica)|line|Hold the line = espera al teléfono.
p|Could you __ me through to purchasing? (pasarme)|put|Put me through = pasar la llamada.
p|Could you speak more __, please? (despacio)|slowly|More slowly = más despacio.
p|I'll call you __ later. (de vuelta)|back|Call back = devolver llamada.
t|Transform into a question: They were checking the drawing.|Were they checking the drawing?|Invierte were y sujeto.
t|Ask about the place: She works in Bilbao. (Where)|Where does she work?|Where + does + sujeto + verbo.
t|Ask about the person: Mark designed the part. (Who, subject)|Who designed the part?|Who es sujeto, no se usa did.
t|Ask about the time: They delivered the order on Monday. (When)|When did they deliver the order?|When + did + sujeto + base.
`,
5:`
g|You __ check the dimensions. (consejo: should)|should|Should + infinitivo.
g|You __ ignore a warning. (consejo negativo: should)|should not/shouldn't|Should not = consejo negativo.
g|__ you send me the drawing, please? (petición cortés: could)|Could|Could para peticiones corteses.
g|She __ use CAD very well. (capacidad: can)|can|Can + infinitivo, sin -s.
g|Last year I __ read technical drawings in English. (capacidad pasada: could)|could|Could expresa capacidad pasada general.
g|Employees __ follow the safety policy. (obligación: must)|must|Must expresa obligación.
g|You __ enter a restricted area without permission. (prohibición: must)|must not/mustn't|Mustn't expresa prohibición.
g|The report is optional. You __ print it. (no es necesario: have to)|do not have to/don't have to|Don't have to no significa prohibición.
g|He __ to wear the required PPE. (have to, present simple)|has|He has to = obligación.
g|__ I ask a question? (permiso formal: may)|May|May en petición de permiso.
g|It __ rain this afternoon. (posibilidad: might)|might|Might + infinitivo.
g|All visitors __ sign in at reception. (obligación: must)|must|Must + verbo base.
g|If I were you, I __ ask the supervisor. (would)|would|Consejo hipotético: would.
g|__ the instruction manual before use. (imperativo: read)|Read|Imperativo: infinitivo sin sujeto.
g|__ touch the component until authorised. (imperativo negativo: do)|Do not/Don't|Don't + infinitivo.
g|First, read the document. __, check the revision number. (después: then)|Then|Then indica secuencia.
g|__ , review the final document. (por último)|Finally|Finally cierra una secuencia.
p|What would you __? (recomendar)|recommend|Would + infinitivo.
p|Why don't you __ the supplier? (contactar)|contact|Why don't you + infinitivo.
p|Let me __ if you need help. (saber)|know|Let me know = avísame.
p|Could you give me some __? (consejo)|advice|Advice es incontable; no advices.
p|Let's get the ball __. (idiom: poner algo en marcha)|rolling|Get the ball rolling = iniciar.
p|We are on the same __. (idiom: de acuerdo)|page|On the same page.
p|We are back to square __. (idiom: volver a empezar)|one|Back to square one.
t|Translate: Deberías comprobar el plano. (should / drawing)|You should check the drawing|Should + verbo base.
t|Rewrite using must not: Do not enter.|You must not enter/You mustn't enter|Must not expresa prohibición.
t|Make it negative: You should use this file.|You should not use this file/You shouldn't use this file|Should not + base.
t|Translate: ¿Podrías ayudarme, por favor? (could)|Could you help me please?/Could you help me, please?|Petición cortés.
`,
6:`
g|The parts __ (inspect, present simple passive) every day.|are inspected|Plural: are + participio.
g|Steel __ (use, present simple passive) in many components.|is used|Is + participio.
g|The drawing __ (approve, past simple passive) yesterday.|was approved|Past passive: was + participio.
g|The products __ (deliver, past simple passive) last week.|were delivered|Plural: were + participio.
g|The order __ (ship, future passive) tomorrow.|will be shipped|Will be + participio.
g|The faulty part __ (replace, future passive) next week.|will be replaced|Future passive.
g|The email __ (send, present perfect passive) already.|has been sent|Has been + participio.
g|The documents __ (check, present perfect passive) already.|have been checked|Plural: have been + participio.
g|The drawing must __ (be, check; modal passive) before approval.|be checked|Modal + be + participio.
g|These goods should __ (be, inspect; modal passive).|be inspected|Should be + participio.
g|The sample __ (test, present continuous passive) right now.|is being tested|Is being + participio.
g|The components __ (pack, past continuous passive) when I arrived.|were being packed|Were being + participio.
g|The invoice __ (not pay, past simple passive) yesterday.|was not paid/wasn't paid|Was not + participio.
g|The machine __ (make, past simple passive) in 2020.|was made|Make → made.
g|The instructions __ (write, present simple passive) in English.|are written|Write → written.
g|The package __ (damage, past simple passive) during transport.|was damaged|Past passive.
p|I am writing to __ about the delay. (reclamar)|complain|Complain about = quejarse de.
p|I would appreciate a __ for the damaged item. (reemplazo)|replacement|Replacement = sustitución.
p|We apologise __ the inconvenience. (preposition)|for|Apologise for.
p|We will look __ the issue. (investigar, preposition)|into|Look into = investigar.
p|Please find __ photographs of the faulty parts. (adjuntas)|attached|Attached = adjunto.
p|We would like a full __. (reembolso)|refund|Refund = reembolso.
p|The goods arrived __. (dañados)|damaged|Damaged = dañado.
p|Thank you for bringing this matter to our __. (atención)|attention|Bring to our attention = informar.
t|Rewrite in passive: They inspect the parts every day.|The parts are inspected every day|Present simple passive.
t|Rewrite in passive: They delivered the order yesterday.|The order was delivered yesterday|Past simple passive.
t|Rewrite in passive: They will replace the shaft.|The shaft will be replaced|Future passive.
t|Rewrite in passive: They have approved the drawing.|The drawing has been approved|Present perfect passive.
t|Rewrite in passive: They must check the dimensions.|The dimensions must be checked|Modal passive.
`,
7:`
g|This plate is __ (thick, comparative) than that one.|thicker|Adjetivo corto + -er.
g|This shaft is __ (long, comparative) than the other.|longer|Comparativo de long.
g|Aluminium is __ (light, comparative) than steel in density.|lighter|Light → lighter.
g|This component is __ (heavy, comparative) than the old one.|heavier|Consonante-y → -ier.
g|The new CAD system is __ (easy, comparative) to use.|easier|Easy → easier.
g|This method is __ (efficient, comparative) than the previous one.|more efficient|More + adjetivo largo.
g|This instrument is __ (accurate, comparative) than the old model.|more accurate|Adjetivo largo: more accurate.
g|The new report is __ (good, comparative) than the first one.|better|Good → better.
g|The defect is __ (bad, comparative) than expected.|worse|Bad → worse.
g|This is the __ (small, superlative) part in the assembly.|smallest|The + -est.
g|This is the __ (heavy, superlative) machine in the workshop.|heaviest|Heavy → heaviest.
g|It is the __ (expensive, superlative) tool in the catalogue.|most expensive|Most + adjetivo largo.
g|This is the __ (good, superlative) design so far.|best|Good → best.
g|That was the __ (bad, superlative) result of the three.|worst|Bad → worst.
g|This hole is wider __ that one. (preposition)|than|Comparativo + than.
g|This drawing is as clear __ the original. (preposition)|as|As + adjective + as.
g|The new process is less __ (expensive) than the old one.|expensive|Less + adjetivo + than.
p|PPE stands for personal protective __. (equipo)|equipment|Personal protective equipment.
p|Wear safety __ to protect your eyes. (gafas)|glasses/goggles|Safety glasses/goggles: gafas de protección; el tipo depende del riesgo.
p|A risk __ identifies hazards. (evaluación)|assessment|Risk assessment = evaluación de riesgos.
p|An emergency __ is a way out of a building. (salida)|exit|Emergency exit = salida de emergencia.
p|The company __ explains the general rules. (política)|policy|Policy = política/norma de empresa.
p|The instruction __ explains how a product works. (manual)|manual|Instruction manual = manual de instrucciones.
p|A near __ is an incident that could have caused harm. (casi accidente)|miss|Near miss = incidente sin daño potencialmente peligroso.
p|The workshop has a first aid __. (botiquín)|kit|First aid kit = botiquín.
t|Translate: Esta pieza es más grande que aquella. (big)|This part is bigger than that one|Big → bigger (duplica consonante).
t|Translate: Este es el mejor diseño. (best)|This is the best design|Good → best.
t|Correct the error: This is more cheaper.|This is cheaper|No se usa more con -er.
`
};
const GROUPS=[
{id:"draw",title:"Dibujo técnico y CAD",en:"Technical drawing & CAD"},
{id:"dim",title:"Medición, tolerancias y calidad",en:"Measurement, tolerances & quality"},
{id:"mat",title:"Materiales y resistencia",en:"Materials & mechanical properties"},
{id:"machine",title:"Máquinas y mecanizado",en:"Machining & tools"},
{id:"parts",title:"Elementos mecánicos y montajes",en:"Mechanical components"},
{id:"forming",title:"Chapa, soldadura y fabricación",en:"Sheet metal, joining & production"},
{id:"safety",title:"Seguridad, mantenimiento y taller",en:"Workshop safety & maintenance"},
{id:"office",title:"Inglés profesional y empresa",en:"Workplace English"}
];
/* Cada fila: término inglés | traducción | oración original con hueco | equivalentes opcionales aceptados en inglés */
const VOCAB_RAW={
draw:`
technical drawing|plano técnico|The machinist checks the __ before inspecting the part.|engineering drawing/technical drawing/engineering print
drawing|plano, dibujo|Please send me the revised __.
sketch|croquis|The designer makes a quick __ of the idea.
CAD|diseño asistido por ordenador|We use __ software to design the bracket.|computer-aided design
assembly drawing|plano de conjunto|The __ shows how all the components fit together.
detail drawing|plano de detalle|The __ gives the information needed for one part.|part drawing
section view|vista en corte|A __ reveals the inside of the component.|sectional view/cross-sectional view
front view|alzado, vista frontal|The __ shows the component from the front.
top view|planta, vista superior|The __ shows the component from above.
side view|perfil, vista lateral|The __ shows the component from the side.
isometric view|vista isométrica|An __ represents a three-dimensional object.
hidden line|línea oculta|A dashed __ represents an edge that cannot be seen directly.
centre line|eje de simetría, línea de centro|The __ indicates the axis of the hole.|center line/centerline/centreline
dimension|cota, dimensión|Each __ specifies a size or distance.
dimensioning|acotación|Correct __ ensures that the drawing gives the required sizes.
dimension line|línea de cota|A __ shows the direction and extent of a measurement.
extension line|línea auxiliar de cota|An __ extends from the feature towards the dimension line.
leader line|línea de referencia, llamada|A __ points to the feature described by a note.|leader
scale|escala|The size of the drawing is related to the actual size by its __.
title block|cajetín|The __ contains the drawing number and revision.
revision|revisión|The drawing's __ identifies its current version.
bill of materials|lista de materiales|The __ lists the parts required for the assembly.|BOM/parts list
diameter|diámetro|The __ of the circular hole is 20 mm.
radius|radio|The __ is half the diameter.
chamfer|chaflán|The drawing specifies a __ on the edge.
fillet|redondeo, radio de acuerdo|The internal corner has a rounded __.
cross-section|sección transversal|The __ shows the shape at a particular cut.|cross section
solid model|modelo sólido|The CAD operator creates a three-dimensional __.|3D model
extrusion|extrusión, operación de extruir|The CAD feature creates a solid by extending a profile: an __.|extrude
symmetry|simetría|This part has __ about its central plane.
projection|proyección|Orthographic __ represents a 3D object in separate views.
first-angle projection|proyección del primer diedro|The drawing uses European __ conventions.|first angle projection
`,
dim:`
length|longitud|The __ of the plate is 120 mm.
width|anchura, ancho|The __ of the slot is 12 mm.
height|altura|The __ of the bracket is 70 mm.
thickness|espesor, grosor|The sheet has a __ of 2 mm.
depth|profundidad|The __ of the blind hole is specified on the drawing.
angle|ángulo|The drawing indicates a 45-degree __.
tolerance|tolerancia|The allowed variation from the nominal size is the __.
nominal size|medida nominal|The intended reference size is the __.|nominal dimension
upper limit|límite superior|The maximum acceptable dimension is the __.
lower limit|límite inferior|The minimum acceptable dimension is the __.
clearance fit|ajuste con juego|The shaft and hole have a __, so there is always clearance.
interference fit|ajuste con apriete|In an __, the shaft is larger than the hole within the specified limits.
transition fit|ajuste indeterminado, de transición|A __ may produce clearance or interference depending on actual sizes.
surface finish|acabado superficial|The drawing specifies the required __ of the machined surface.
surface roughness|rugosidad superficial|Ra is a parameter used to describe __.|roughness
flatness|planitud|The __ tolerance controls how far a surface may depart from a plane.
perpendicularity|perpendicularidad|The __ requirement controls orientation relative to a 90-degree direction.
parallelism|paralelismo|The __ tolerance controls orientation relative to a parallel reference.
cylindricity|cilindricidad|The __ tolerance controls the form of a cylindrical surface.
concentricity|concentricidad|The drawing includes a requirement concerning the __ of circular features.
coaxiality|coaxialidad|Both cylindrical features are required to share a common axis, ensuring __.
runout|excentricidad de giro, alabeo de giro|The inspection uses an indicator to assess rotational __.|run-out
datum|referencia geométrica|A __ provides a reference for geometric tolerances.
vernier caliper|calibre, pie de rey|A __ is used to measure external and internal dimensions.|vernier calliper/caliper/calliper
micrometer|micrómetro|A __ is a precision measuring instrument for small dimensions.|micrometre
dial indicator|reloj comparador|The engineer uses a __ to detect small changes in position.|dial gauge/dial test indicator
feeler gauge|galga de espesores|A __ measures the gap between two surfaces.|feeler gage
inspection|inspección|The parts undergo a final __ before shipping.
accuracy|exactitud|Measurement __ describes closeness to the reference value.
precision|precisión|Measurement __ describes the agreement between repeated measurements.
defect|defecto|The quality inspector records the __ in the report.
out of tolerance|fuera de tolerancia|This diameter is __ and the part must be reviewed.
`,
mat:`
steel|acero|The bracket is made of __.
stainless steel|acero inoxidable|The component requires corrosion resistance, so the drawing specifies __.
carbon steel|acero al carbono|The specification calls for __ with a defined carbon content.
cast iron|fundición de hierro|The old machine base is made of __.
aluminium|aluminio|The lightweight housing is made of __.|aluminum
copper|cobre|Electrical conductors may be made of __.
brass|latón|__ is an alloy of copper and zinc.
bronze|bronce|__ is commonly a copper-based alloy containing tin.
alloy|aleación|A metal combined with other elements is an __.
plastic|plástico|The protective cover is made of __.
density|densidad|Mass per unit volume is called __.
hardness|dureza|Resistance to indentation is a measure of __.
strength|resistencia mecánica|The designer checks the material's __ before selecting it.
tensile strength|resistencia a tracción|The maximum tensile stress sustained in a tensile test is the __.
yield strength|límite elástico (tensión de fluencia)|The stress at which significant permanent deformation begins is related to the __.|yield stress
ductility|ductilidad|The ability to deform plastically in tension is called __.
brittleness|fragilidad|A tendency to break with little plastic deformation is called __.
toughness|tenacidad|The ability to absorb energy before fracture is called __.
elasticity|elasticidad|The ability to return to the original shape after unloading is __.
plastic deformation|deformación plástica|Permanent deformation after unloading is __.
stress|tensión mecánica|Force per unit area is called __ in a simple tension test.
strain|deformación unitaria|Change in length divided by original length is engineering __.
load|carga|The bracket is designed to support a specified __.
tension|tracción|The tie rod is loaded in __.|tensile loading
compression|compresión|The column is loaded in __.
shear|cortadura, cizalladura|The fastener can be subjected to __.
bending|flexión|The beam is subjected to __.
torsion|torsión|A shaft transmitting torque is subjected to __.
torque|par de torsión|The motor produces a specified __.
fatigue|fatiga|Repeated loading can lead to material __.
corrosion|corrosión|The material is protected against __.
heat treatment|tratamiento térmico|The required __ changes the properties of the steel.
hardening|endurecimiento, temple (según proceso)|The steel undergoes a __ process to increase hardness.
tempering|revenido|After hardening, __ can adjust hardness and toughness.
case hardening|endurecimiento superficial|__ creates a harder surface layer while retaining different core properties.
`,
machine:`
lathe|torno|A __ is a machine used for turning workpieces.
milling machine|fresadora|A __ uses rotating cutters to remove material.
drill press|taladro de columna|A __ is a stationary drilling machine.|pillar drill
grinding machine|rectificadora|A __ uses abrasive tools to finish components.
CNC|control numérico por ordenador|A __ machine follows programmed instructions.|computer numerical control
machining|mecanizado|__ removes material to produce the required shape.
turning|torneado|A lathe is commonly used for __ operations.
milling|fresado|A rotating multi-edge cutter is used in __.
drilling|taladrado|Creating a hole with a drill is called __.
boring|mandrinado|Enlarging an existing hole using a single-point tool is called __.
reaming|escariado|A reamer finishes a hole by __.
grinding|rectificado|Abrasive removal using a grinding wheel is called __.
tapping|roscado interior con macho|Creating an internal thread with a tap is called __.
thread cutting|corte de rosca, roscado|The operation of forming a thread by cutting is __.|threading
cutting tool|herramienta de corte|The machine uses a __ to remove material.
drill bit|broca|The __ creates the hole.|drill
milling cutter|fresa|The __ removes material as it rotates.
end mill|fresa de mango|An __ is a milling tool with cutting edges at its end.
tap|macho de roscar|A __ cuts or forms an internal thread.
die|terraja (roscado exterior), matriz (conformado)|A threading __ is used to make an external thread.
reamer|escariador|A __ is used to finish the diameter of an existing hole.
workpiece|pieza a mecanizar|The __ is the material being processed.
chuck|plato, portabrocas|The machine __ holds the workpiece or tool.
vice|mordaza, tornillo de banco|A __ holds a part securely during a suitable operation.|vise
spindle|husillo|The machine __ rotates the tool or workpiece.
feed rate|avance|The programmed __ describes the rate of tool movement relative to the workpiece.
cutting speed|velocidad de corte|The __ relates to cutting edge movement relative to the material surface.
coolant|refrigerante de corte|The process uses a suitable __ to manage heat.
chip|viruta|A small piece of removed material is a __.|swarf
burr|rebaba|The inspection found a sharp __ on the edge.
deburring|desbarbado|Removing unwanted burrs is called __.
tool holder|portaherramientas|The __ supports the cutting tool.|toolholder
roughing|desbaste|The initial material-removal stage is __.
finishing|acabado, operación de acabado|The final operation to achieve the required surface is __.
`,
parts:`
shaft|eje, árbol|The rotating __ transmits torque.
axle|eje de soporte o rueda|The wheel assembly is supported by an __.
sleeve|manguito, casquillo|The cylindrical __ fits around the shaft.|bushing
bearing|rodamiento, cojinete|The __ supports relative motion between components.
ball bearing|rodamiento de bolas|A __ contains balls between its races.
gear|engranaje, rueda dentada|A __ transmits motion through meshing teeth.
gearbox|caja de cambios, reductor|The machine uses a __ to change speed or torque.
pulley|polea|A belt passes around the __.
belt|correa|The drive uses a flexible __.
coupling|acoplamiento|A __ connects two shafts.
bolt|perno, tornillo con tuerca|A __ is fitted through a hole and used with a nut.
screw|tornillo|The cover is held in place with a __.
nut|tuerca|The bolt is secured by a __.
washer|arandela|A __ is placed under the nut to distribute load.
thread|rosca|The bolt has an external __.
pitch|paso de rosca|The distance between successive corresponding thread points is the __.|thread pitch
stud|espárrago|A threaded __ projects from the housing.
pin|pasador|A __ locates the two components.
dowel pin|pasador de centrado|A __ helps locate parts accurately.|dowel
key|chaveta|A __ fits in slots to transmit torque between a shaft and hub.
keyway|chavetero|The shaft has a __ for the key.
spring|muelle, resorte|A __ stores mechanical energy when deformed.
seal|junta de estanqueidad, retén|A __ helps prevent leakage.
gasket|junta plana|A __ seals the joint between two stationary faces.
O-ring|junta tórica|An __ is a ring-shaped sealing element.|o ring
bracket|soporte, escuadra|The mounting __ supports the device.
flange|brida|The pipe ends are connected by a __.
housing|carcasa, alojamiento|The bearing sits inside the __.
through hole|agujero pasante|A __ goes through the entire component.|through-hole
blind hole|agujero ciego|A __ does not pass all the way through the part.
counterbore|cajeado cilíndrico|A __ provides a cylindrical recess for a fastener head.
countersink|avellanado|A __ creates a conical recess for a countersunk screw.
`,
forming:`
sheet metal|chapa metálica|The cover is formed from __.
metal plate|placa metálica|The bracket is cut from a thick __.|plate
bending|plegado, doblado|The sheet-metal process creates an angle by __.
bend radius|radio de plegado|The drawing specifies the __ of the corner.
press brake|plegadora|A __ is commonly used to bend sheet metal.
punch|punzón|The __ acts against a die in a press operation.
die|matriz|The sheet is shaped using a punch and a __.
punching|punzonado|A hole can be produced in sheet metal by __.
stamping|estampación|A press can form sheet-metal parts through __.
shearing|cizallado|Cutting sheet metal between blades is called __.
laser cutting|corte por láser|The flat profiles are produced by __.
waterjet cutting|corte por chorro de agua|__ uses a high-pressure jet as a cutting method.|water jet cutting
casting|fundición, colada|Producing a part by pouring molten material into a mould is __.
mould|molde|The casting takes the shape of the __.|mold
pattern|modelo de fundición|The __ is used to create the mould cavity.
forging|forja|Shaping metal using compressive forces is called __.
extrusion|extrusión|In __, material is forced through a shaped opening.
welding|soldadura|Joining components by a welding process is called __.
weld|cordón o unión soldada|The drawing specifies the required __.
weld joint|unión soldada|The __ connects the two metal components.|welded joint
filler metal|metal de aportación|The welding process may use __.
riveting|remachado|Joining sheets with rivets is called __.
rivet|remache|A __ is a mechanical fastener used to join parts.
powder metallurgy|pulvimetalurgia|__ produces components using metal powders.
sintering|sinterizado|Powder particles are bonded during __.
injection moulding|moldeo por inyección|Plastic components may be made by __.|injection molding
prototype|prototipo|The team builds a __ before series production.
batch|lote|The order consists of a __ of 100 parts.
manufacturing process|proceso de fabricación|The engineer selects a suitable __ for the component.
lead time|plazo de aprovisionamiento o fabricación|The supplier confirms the __ for the order.
scrap|chatarra, descarte de material|The workshop separates metal __ for recycling.
`,
safety:`
personal protective equipment|equipo de protección individual (EPI)|PPE stands for __.|PPE
safety glasses|gafas de seguridad|The safety document lists __ for eye protection.|safety goggles/protective glasses
safety boots|botas de seguridad|The policy specifies __ as required footwear.|safety shoes
hearing protection|protección auditiva|The risk assessment specifies __ for this area.|ear protection
face shield|pantalla facial|The document specifies a __ for face protection.
protective gloves|guantes de protección|The risk assessment identifies tasks requiring __.|safety gloves
hazard|peligro|A potential source of harm is a __.
risk assessment|evaluación de riesgos|A __ identifies hazards and evaluates risks.
warning sign|señal de advertencia|The __ alerts workers to a hazard.
emergency exit|salida de emergencia|The __ must be identified on the evacuation plan.
first aid kit|botiquín|The safety guide states where the __ is located.
fire extinguisher|extintor|The __ is marked on the fire safety plan.
accident|accidente|The supervisor records the __ in the incident report.
near miss|incidente sin lesión con potencial de daño|A __ is an event that could have caused injury.|near-miss
training|formación|The company provides safety __ to new employees.
procedure|procedimiento|The documented __ describes the approved way of working.
maintenance|mantenimiento|Regular __ helps maintain equipment condition.
preventive maintenance|mantenimiento preventivo|Scheduled servicing is a form of __.
breakdown|avería|The machine stopped because of a __.
fault|fallo|The technician identifies a __ in the control system.
repair|reparación|The service report describes the __ of the machine.
manual|manual|Consult the manufacturer's __ for approved instructions.
workshop|taller|The technicians work in the __.
ergonomics|ergonomía|__ considers how work can be adapted to people.
housekeeping|orden y limpieza en el lugar de trabajo|Good __ is a topic in the workshop safety policy.
machine guard|resguardo de máquina|A __ helps prevent access to hazardous moving parts.
incident report|informe de incidente|The employee completes an __ after the event.
safety data sheet|ficha de datos de seguridad|The __ provides information about a chemical product.|SDS
`,
office:`
CV|currículum vitae|The applicant sends a __ to the employer.|curriculum vitae/resume/résumé
cover letter|carta de presentación|The application includes a __ explaining motivation.
job vacancy|vacante de empleo|The company advertises a __ for a CAD technician.|vacancy/job opening
job title|puesto, nombre del puesto|The advertisement states the __.
job description|descripción del puesto|The __ describes the duties and responsibilities.
job interview|entrevista de trabajo|The candidate prepares for the __.
applicant|solicitante, candidato|The __ submits an application before the deadline.|candidate
employer|empleador, empresa contratante|The __ offers a position to the candidate.
employee|empleado|The __ works for the company.
skills|habilidades, competencias|CAD and communication are useful __.
qualifications|titulaciones, cualificaciones|The job requires specific __.
work experience|experiencia laboral|The CV includes relevant __.
strengths|fortalezas|In the interview, the candidate describes their __.
salary|salario|The job offer includes information about the __.
deadline|fecha límite, plazo|The project must be finished before the __.
supplier|proveedor|The __ delivers the raw materials.
customer|cliente|The __ ordered ten components.|client
purchase order|orden de compra|The company sends a __ to the supplier.
quotation|presupuesto, oferta económica|The supplier prepares a __ for the customer.|quote
invoice|factura|The customer receives an __ for payment.
delivery note|albarán|The __ accompanies the shipment.
shipment|envío|The logistics team tracks the __.
attachment|archivo adjunto|The drawing is included as an email __.
subject line|asunto del correo|The email's __ describes its purpose.
meeting|reunión|We have a __ with the design team tomorrow.
appointment|cita concertada|The customer confirms an __ for Monday.
complaint|reclamación|The customer submits a __ about the delay.
refund|reembolso|The customer requests a __ of the amount paid.
replacement|repuesto, sustitución|The supplier offers a __ for the faulty product.
quality control|control de calidad|__ checks whether products meet requirements.
shift|turno de trabajo|The technician works the morning __.
overtime|horas extraordinarias|The employee asks about payment for __.
company policy|política de empresa|The __ describes general workplace rules.
guideline|directriz, guía|The document provides a __ for professional communication.
responsibility|responsabilidad|The job description lists each employee's __.
report|informe|The technician writes a __ on the incident.
`
};
const VOCAB=Object.entries(VOCAB_RAW).flatMap(([group,raw])=>raw.trim().split('\n').map((line,i)=>{
 const [en,es,context,alts]=line.split('|');
 return{id:'v-'+group+'-'+(i+1),group,en,es,context,accept:[en,...(alts?alts.split('/'):[])]};
}));
const EXERCISES=Object.entries(EX_RAW).flatMap(([unit,raw])=>raw.trim().split('\n').map((line,i)=>{
 const [kind,prompt,answer,explain]=line.split('|');
 return{id:'u'+unit+'-'+(i+1),unit:Number(unit),kind,prompt,accept:answer.split('/'),explain};
}));
const TECH_EXERCISES=VOCAB.map(v=>({id:'c-'+v.id,unit:8,kind:'v',group:v.group,prompt:v.context,accept:v.accept,explain:v.en+' = '+v.es,translation:v.es,vocabId:v.id}));
const TRANSLATIONS=VOCAB.map(v=>({id:'tr-'+v.id,unit:8,kind:'tr',group:v.group,prompt:v.es,accept:v.accept,explain:v.en+' = '+v.es,vocabId:v.id}));
const LISTENING=VOCAB.map(v=>({id:'l-'+v.id,unit:8,kind:'l',group:v.group,prompt:'Escucha y escribe el término en inglés.',accept:[v.en],explain:v.en+' = '+v.es,audio:v.en,vocabId:v.id}));
const ALL=[...EXERCISES,...TECH_EXERCISES,...TRANSLATIONS,...LISTENING];
