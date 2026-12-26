/* Actividades originales inspiradas en los formatos de autoevaluación de las siete unidades BIRT.
   Los sets contienen uno o varios apartados puntuables, sin copiar el banco privado. */
const F=(prompt,answers,explain)=>({prompt,accept:answers.split('|'),explain});
const C=(prompt,answer,wrong,explain)=>({...F(prompt,answer,explain),options:[answer,...wrong]});
const M=(prompt,answer,explain)=>F(prompt,answer,explain);
const B=(unit,slug,format,title,instruction,parts,extra={})=>({id:'b-'+unit+'-'+slug,unit,kind:'birt',format,prompt:title,instruction,parts,...extra});
const BIRT_FORMATS=[['fill','Huecos y tiempos verbales'],['transform','Transformaciones'],['cloze','Textos con huecos'],['match','Relacionar'],['choice','Selección de opciones'],['reading','Comprensión lectora']];
const BIRT_EXERCISES=[
B(1,'present-mixed','fill','Daily work and current tasks','Complete the sentences with the correct form of the verbs in brackets.',[
F('The designer ___ (check) new drawings every morning.','checks','Rutina; tercera persona del singular: -s.'),
F('Look! The engineers ___ (test) the new prototype.','are testing','Acción ahora: are + -ing.'),
F('My colleague ___ (not use) CAD at weekends.','does not use|doesn’t use','Negativa present simple: does not + base.'),
F('I ___ (prepare) my portfolio at the moment.','am preparing','At the moment: present continuous.'),
F('___ your supervisor work on Saturdays? (do)','Does','Pregunta en present simple: Does + sujeto + base.')]),
B(1,'past-mixed','fill','A busy day in the design office','Put the verbs into the correct form. Use the context.',[
F('At nine yesterday, we ___ (review) the assembly drawing.','were reviewing','Acción en curso en un momento pasado.'),
F('I ___ (receive) the email while I was working.','received','Acción puntual pasada.'),
F('She ___ (not finish) the model last Friday.','did not finish|didn’t finish','Negación past simple: did not + base.'),
F('They ___ (make) two prototypes last month.','made','Make → made.'),
F('While he ___ (measure) the shaft, the inspector arrived.','was measuring','Acción en curso interrumpida.')]),
B(1,'questions','transform','Questions and negative sentences','Rewrite each sentence as indicated.',[
F('She designs metal components. (question)','Does she design metal components?','Does + sujeto + verbo base.'),
F('They are reviewing the order. (question)','Are they reviewing the order?','Inversión de are y sujeto.'),
F('He used a lathe yesterday. (negative)','He did not use a lathe yesterday.|He didn’t use a lathe yesterday.','Did not + use, no used.'),
F('They were checking the parts. (question)','Were they checking the parts?','Were + sujeto + -ing.'),
F('She works in Bilbao. (ask about place: Where)','Where does she work?','Where + does + sujeto + verbo base.')]),
B(1,'cv','cloze','Complete a professional profile','Complete the profile using the words in the box. Use each word once.',[
F('Gap 1','qualifications','Qualifications: titulaciones.'),
F('Gap 2','experience','Work experience: experiencia laboral.'),
F('Gap 3','skills','Skills: competencias.'),
F('Gap 4','position','Position: puesto.'),
F('Gap 5','attached','Attached: adjunto.')],{passage:'I have technical [1] in mechanical design and some work [2] in a workshop. My main [3] include CAD and teamwork. I am interested in the [4] of junior designer. Please find my CV [5].',bank:['qualifications','experience','skills','position','attached']}),
B(1,'third-person','match','Third person singular','Match each infinitive with its third person singular form.',[
M('study','studies','Consonante + y → ies.'),M('fix','fixes','Verbo en x → es.'),M('go','goes','Go → goes.'),M('design','designs','Añade s.'),M('have','has','Have → has.')],{shared:['studies','fixes','goes','designs','has']}),
B(1,'tense-choices','choice','Choose the correct tense','Choose the best option for each sentence.',[
C('I ___ drawings every day.','check',['am check','checks','checking'],'Habito: present simple.'),
C('The telephone rang while she ___ the report.','was writing',['writes','were writing','write'],'Acción en curso pasada.'),
C('They ___ the parts yesterday.','measured',['are measuring','measure','was measuring'],'Yesterday: past simple.'),
C('He ___ at the moment.','is studying',['studies every day','are studying','study'],'Acción actual: present continuous.'),
C('___ she submit her CV last week?','Did',['Does','Was','Is'],'Past simple question.')]),
B(1,'profile-reading','reading','A junior CAD technician','Read the text and answer the questions.',[
C('What does Nora study?','Mechanical design',['Marketing','Electrical installation','Accounting'],'El texto indica mechanical design.'),
C('Which software did she use during her placement?','CAD software',['Payroll software','Video editing software','A CRM'],'Usó CAD.'),
C('What is she doing now?','Preparing a portfolio',['Starting a new job','Driving a forklift','Writing an invoice'],'Está preparando un portfolio.'),
C('What type of job is she looking for?','A junior design position',['A manager position','A sales position','A driving position'],'Busca un puesto de diseño junior.')],{passage:'Nora studies mechanical design at a vocational college. Last summer, she completed a placement in a small engineering company, where she used CAD software and checked simple technical drawings. She is preparing a portfolio now because she wants to apply for a junior design position.'}),
B(2,'perfect-past','fill','Interview experience','Complete the sentences with the correct tense.',[
F('I ___ (complete) my placement last June.','completed','Fecha pasada terminada.'),
F('She ___ (work) here since 2024.','has worked|has been working','Since conecta pasado y presente.'),
F('We ___ (not receive) a reply yet.','have not received|haven’t received','Yet: present perfect.'),
F('___ you ever used a micrometer? (have)','Have','Pregunta sobre experiencia.'),
F('He ___ (write) his cover letter yesterday.','wrote','Yesterday: past simple.')]),
B(2,'perfect-forms','fill','Past participles','Complete each sentence with the correct past participle.',[
F('I have ___ (take) three measurements.','taken','Take → took → taken.'),
F('She has ___ (see) the new machine.','seen','See → saw → seen.'),
F('They have ___ (make) two samples.','made','Make → made → made.'),
F('We have ___ (send) the application.','sent','Send → sent → sent.'),
F('He has ___ (write) a report.','written','Write → wrote → written.')]),
B(2,'interview-transform','transform','Present perfect questions','Rewrite the sentences as indicated.',[
F('You have completed the training. (question)','Have you completed the training?','Invierte have y sujeto.'),
F('She has used this software. (negative)','She has not used this software.|She hasn’t used this software.','Has not + participio.'),
F('They have worked in a workshop. (question)','Have they worked in a workshop?','Have + sujeto + participio.'),
F('He has seen the job advert. (negative)','He has not seen the job advert.|He hasn’t seen the job advert.','Has not + seen.')]),
B(2,'job-ad','cloze','Job advert','Complete the job advert with the words in the box.',[
F('Gap 1','vacancy','Vacancy: vacante.'),
F('Gap 2','duties','Duties: funciones.'),
F('Gap 3','qualifications','Qualifications: formación/titulaciones.'),
F('Gap 4','salary','Salary: salario.'),
F('Gap 5','deadline','Deadline: fecha límite.')],{passage:'We have a [1] for a CAD technician. Your main [2] will include preparing technical drawings and supporting production. Applicants should have relevant [3]. The [4] depends on experience. The application [5] is 30 April.',bank:['vacancy','duties','qualifications','salary','deadline']}),
B(2,'job-vocab','match','Job vocabulary','Match each term with its definition.',[
M('Applicant','A person who applies for a job','Applicant: candidato.'),
M('Employer','A person or company that hires workers','Employer: empleador.'),
M('Salary','Money paid regularly for work','Salary: salario.'),
M('Requirements','The things needed for a position','Requirements: requisitos.'),
M('Strengths','The things a person does well','Strengths: fortalezas.')],{shared:['A person who applies for a job','A person or company that hires workers','Money paid regularly for work','The things needed for a position','The things a person does well']}),
B(2,'since-for','choice','Experience and time expressions','Choose the best option.',[
C('I have worked here ___ 2022.','since',['for','ago','yet'],'Since + inicio.'),
C('He has studied English ___ six months.','for',['since','already','ago'],'For + duración.'),
C('Have you finished the drawing ___?','yet',['since','ago','never'],'Yet en pregunta sobre tarea pendiente.'),
C('I ___ the interview two days ago.','attended',['have attended','has attended','attend'],'Ago: pasado terminado.'),
C('She has never ___ a CNC machine.','operated',['operate','operates','operating'],'Participio tras has.')]),
B(2,'advert-reading','reading','An engineering job advertisement','Read the advert and choose the correct answers.',[
C('What is the position?','Junior mechanical designer',['Welder','Receptionist','Sales manager'],'Es un puesto de diseñador mecánico junior.'),
C('Is CNC experience essential?','No, it is desirable',['Yes, it is essential','No, it is forbidden','The advert does not mention CNC'],'Se indica desirable.'),
C('What must candidates send?','A CV and portfolio',['A safety report','An invoice','A photograph only'],'CV y portfolio.'),
C('When is the deadline?','15 May',['5 May','15 June','20 April'],'15 May.')],{passage:'Junior mechanical designer required. The successful candidate will prepare drawings and help update design documentation. A vocational qualification in mechanical design is essential. CNC experience is desirable but not required. Please send your CV and portfolio by 15 May.'}),
B(3,'future-mixed','fill','Plans, promises and arrangements','Complete each sentence with an appropriate future form. Use the context and the verb in brackets.',[
F('I have just decided: I ___ (send) the email now.','will send|’ll send','Decisión espontánea: will.'),
F('We have already decided that we ___ (buy) a new measuring tool next month.','are going to buy','Intención decidida previamente: going to.'),
F('I promise I ___ (not forget) the meeting.','will not forget|won’t forget','Promesa: will.'),
F('My appointment is booked. I ___ (meet) the supplier tomorrow at 10.','am meeting','Acuerdo concertado: present continuous.'),
F('Look at those clouds! It ___ (rain).','is going to rain','Indicio visible: going to.')]),
B(3,'messages','fill','Professional written communication','Complete the sentences with the correct word or expression.',[
F('Could you ___ the delivery date? (confirm)','confirm','Could + infinitivo.'),
F('Please find the drawing ___ to this email. (attach)','attached','Attached = adjunto.'),
F('I am writing ___ request a quotation.','to','To + infinitivo de finalidad.'),
F('Thank you ___ your message.','for','Thank you for.'),
F('I look forward to ___ (hear) from you.','hearing','Look forward to + gerundio.')]),
B(3,'future-transform','transform','Questions and negatives about the future','Rewrite each sentence as indicated.',[
F('They are going to order steel. (question)','Are they going to order steel?','Inversión de are.'),
F('She will attend the meeting. (negative)','She will not attend the meeting.|She won’t attend the meeting.','Will not + infinitivo.'),
F('He is meeting the client tomorrow. (question)','Is he meeting the client tomorrow?','Inversión de is.'),
F('We will send the specification. (negative)','We will not send the specification.|We won’t send the specification.','Will not + send.')]),
B(3,'email-cloze','cloze','An email to a supplier','Complete the email using the words in the box.',[
F('Gap 1','Dear','Dear: saludo formal.'),
F('Gap 2','writing','I am writing to...'),
F('Gap 3','quotation','Quotation: presupuesto/oferta.'),
F('Gap 4','confirm','Confirm: confirmar.'),
F('Gap 5','regards','Kind regards: despedida formal.')],{passage:'[1] Ms Taylor,\nI am [2] to request a [3] for 50 metal brackets. Could you please [4] the delivery date?\nKind [5],\nDavid',bank:['Dear','writing','quotation','confirm','regards']}),
B(3,'email-match','match','Parts of a professional email','Match each term with the correct definition.',[
M('Subject line','A brief description of the message','Asunto.'),
M('Salutation','The greeting at the beginning','Saludo.'),
M('Body','The main content of the message','Cuerpo.'),
M('Attachment','A file included with the message','Adjunto.'),
M('Closing','The farewell at the end','Despedida.')],{shared:['A brief description of the message','The greeting at the beginning','The main content of the message','A file included with the message','The farewell at the end']}),
B(3,'future-choice','choice','Future decisions and plans','Choose the best answer for the context.',[
C('A: I cannot open the file. B: Don’t worry, I ___ help you.','will',['am going','would to','am'],'Oferta espontánea.'),
C('We have arranged a meeting. We ___ the client at noon.','are meeting',['meet yesterday','will meeting','is meeting'],'Acuerdo concertado.'),
C('The meeting ___ at 9 tomorrow according to the schedule.','starts',['start','is start','started'],'Horario: present simple.'),
C('She ___ to order some new tools. It is her plan.','is going',['are going','will going','going'],'Be going to.'),
C('Could you ___ the attached file?','check',['checking','checked','to check'],'Could + base.')]),
B(3,'email-reading','reading','A delayed material delivery','Read the email and choose the correct answers.',[
C('What is delayed?','A shipment of steel sheets',['A design meeting','A job interview','An invoice'],'Pedido de chapa.'),
C('When is the new delivery date?','Thursday',['Monday','Tuesday','Wednesday'],'Thursday.'),
C('What does the supplier request?','Confirmation of the new date',['A full refund','A new drawing','Payment in cash'],'Solicita confirmación.'),
C('Is the order cancelled?','No',['Yes','The order was never placed','The email does not mention an order'],'El pedido sigue previsto.')],{passage:'Dear Ms Ruiz,\nWe are writing to inform you that your shipment of steel sheets will be delayed. Instead of arriving on Tuesday, it will arrive on Thursday. We apologise for the inconvenience. Could you please confirm whether the new delivery date is acceptable?\nKind regards,\nThe Supply Team'}),
B(4,'questions-fill','fill','Ask for information','Complete each question with the correct question word or auxiliary.',[
F('___ does the drawing department open? At 8:00.','When|What time','When / what time: cuándo / a qué hora.'),
F('___ designed this component? Sara did.','Who','Who es sujeto.'),
F('___ do you work? In Bilbao.','Where','Where: dónde.'),
F('___ many parts did you order?','How','How many: cuántos.'),
F('___ did the machine stop? Because a fault was detected.','Why','Why: por qué.')]),
B(4,'conditionals','fill','Conditions and consequences','Complete the sentences with the correct form of the verbs. Use the context.',[
F('If metal gets hot, it ___ (expand).','expands','Zero conditional: general truth.'),
F('If the supplier calls tomorrow, I ___ (answer).','will answer','First conditional: situación futura posible.'),
F('If I had more time, I ___ (redesign) the assembly.','would redesign','Second conditional: hipótesis.'),
F('If they ___ (check) the drawing before production, they would have found the error.','had checked','Third conditional: had + participio.'),
F('If the parts arrive by Friday, we ___ (inspect) them on Monday.','will inspect','First conditional.')]),
B(4,'ask-questions','transform','Make questions','Ask for the information indicated.',[
F('The technician works in Galdakao. (Where)','Where does the technician work?','Where + does + sujeto + base.'),
F('They were testing a prototype. (yes/no question)','Were they testing a prototype?','Past continuous: invierte were.'),
F('Anna prepared the CAD model. (Who, subject)','Who prepared the CAD model?','Who sujeto no lleva did.'),
F('We sent the order on Tuesday. (When)','When did we send the order?','When + did + sujeto + base.'),
F('She is checking the dimensions. (What)','What is she checking?','What + is + sujeto + -ing.')]),
B(4,'phone-cloze','cloze','A telephone conversation','Fill in the gaps using the words in the box.',[
F('Gap 1','speaking','Speaking: al identificarse.'),
F('Gap 2','speak','Speak to: hablar con.'),
F('Gap 3','hold','Hold the line: espera.'),
F('Gap 4','message','Leave a message: dejar un recado.'),
F('Gap 5','back','Call back: devolver la llamada.')],{passage:'A: Good morning, design department. Alex [1].\nB: Could I [2] to Ms Green, please?\nA: Please [3] the line. I’m afraid she is unavailable. Would you like to leave a [4]?\nB: Yes, please ask her to call me [5].',bank:['speaking','speak','hold','message','back']}),
B(4,'conditional-match','match','Conditional sentences','Match each beginning with the most suitable ending.',[
M('If a metal expands when heated,','its dimensions may change.','Relación causa-efecto.'),
M('If the order arrives today,','we will inspect it tomorrow.','First conditional.'),
M('If I had a larger budget,','I would buy better software.','Second conditional.'),
M('If we had checked the figures,','we would have spotted the mistake.','Third conditional.')],{shared:['its dimensions may change.','we will inspect it tomorrow.','I would buy better software.','we would have spotted the mistake.']}),
B(4,'question-choice','choice','Questions and conditional forms','Choose the best option.',[
C('If I ___ you, I would ask the supervisor.','were',['am','will be','have been'],'If I were you: hipótesis.'),
C('If she ___ the drawing, we will begin production.','approves',['will approve','would approve','approved yesterday'],'If + present simple.'),
C('Who ___ this drawing?','made',['did made','make yesterday','does made'],'Who como sujeto: verbo en pasado.'),
C('Where ___ they work?','do',['does','is','has'],'Do + they.'),
C('If he had studied, he ___ the test.','would have passed',['will pass','passes','would passed'],'Third conditional.')]),
B(4,'phone-reading','reading','A call from a supplier','Read the dialogue and choose the answers.',[
C('Who is calling?','A supplier',['A job applicant','A teacher','A customer from accounting'],'Supply company.'),
C('Why does the caller need to speak to Marta?','To confirm a drawing revision',['To cancel a course','To ask for a salary','To discuss vacation'],'Revisión del plano.'),
C('Can Marta answer immediately?','No, she is in a meeting',['Yes','No, she is on holiday','She has left the company'],'Está en reunión.'),
C('What should Marta do?','Call the supplier back',['Email a CV','Send an invoice','Visit reception'],'Devolver llamada.')],{passage:'A: Good morning, MetalWorks. How can I help?\nB: Hello, this is Peter from North Supply. Could I speak to Marta? I need to confirm which revision of drawing A12 is correct.\nA: I’m afraid she’s in a meeting. Can I take a message?\nB: Please ask her to call me back this afternoon.'}),
B(5,'modal-fill','fill','Advice, permission and obligation','Complete using an appropriate modal verb. The meaning in brackets is important.',[
F('You ___ check your measurements before submitting a drawing. (advice)','should','Should: consejo.'),
F('___ you send me the specification, please? (polite request)','Could|Would','Could / would: petición cortés.'),
F('Visitors ___ follow the company policy. (obligation)','must|have to','Obligación.'),
F('You ___ enter that restricted area. (prohibition)','must not|mustn’t','Must not: prohibición.'),
F('Printing is optional. You ___ print the document. (no obligation)','do not have to|don’t have to|need not|needn’t','No obligación, no prohibición.')]),
B(5,'instruction-fill','fill','Giving clear instructions','Complete each sentence with the correct form or sequence marker.',[
F('___ (read) the document before making changes.','Read','Imperativo.'),
F('___ (not delete) the original file.','Do not delete|Don’t delete','Imperativo negativo.'),
F('First, review the document. ___, record your comments.','Then|Next|After that','Secuencia.'),
F('If I were you, I ___ ask the manager.','would','Consejo hipotético.'),
F('Could you give me some ___?','advice','Advice es incontable.')]),
B(5,'modal-transform','transform','Rewrite with modal verbs','Rewrite each sentence using the modal expression indicated.',[
F('It is a good idea to check the file. (You should...)','You should check the file.','Should + base.'),
F('Smoking is prohibited here. (You must not...)','You must not smoke here.|You mustn’t smoke here.','Must not: prohibición.'),
F('It is not necessary to print the report. (You do not have to...)','You do not have to print the report.|You don’t have to print the report.','No obligación.'),
F('Please help me with this document. (Could you...)','Could you help me with this document, please?|Could you please help me with this document?|Could you help me with this document?','Petición cortés.')]),
B(5,'advice-cloze','cloze','A colleague needs advice','Complete the dialogue with the words in the box.',[
F('Gap 1','should','Consejo.'),
F('Gap 2','could','Sugerencia.'),
F('Gap 3','must','Obligación.'),
F('Gap 4','First','Secuencia inicial.'),
F('Gap 5','Finally','Secuencia final.')],{passage:'A: I am unsure which drawing is up to date. What [1] I do?\nB: You [2] ask the design team, but you [3] follow the document-control policy. [4], check the revision number. [5], ask the responsible person to confirm.',bank:['should','could','must','First','Finally']}),
B(5,'idiom-match','match','Workplace expressions','Match each expression with its meaning.',[
M('Get the ball rolling','Start an activity','Iniciar.'),
M('Be on the same page','Have a shared understanding','Estar de acuerdo.'),
M('Back to square one','Return to the beginning','Volver al inicio.'),
M('A piece of cake','Something very easy','Algo fácil.'),
M('Keep me posted','Keep me informed','Mantenerme informado.')],{shared:['Start an activity','Have a shared understanding','Return to the beginning','Something very easy','Keep me informed']}),
B(5,'modals-choice','choice','Modal verb meanings','Choose the best option.',[
C('You ___ submit the form today. The deadline is compulsory.','must',['might','could','should not'],'Obligación.'),
C('You ___ use the old form; it is forbidden.','must not',['do not have to','could','might'],'Prohibición.'),
C('You ___ bring a printed copy; digital files are accepted.','do not have to',['must','must not','cannot'],'No obligación.'),
C('I ___ use CAD when I was a student.','could',['can yesterday','must to','will can'],'Capacidad pasada.'),
C('Could you ___ me some advice?','give',['to give','gives','gave'],'Modal + base.')]),
B(5,'manual-reading','reading','A document-control note','Read the note and answer the questions.',[
C('Who should approve a drawing revision?','The responsible reviewer',['Any visitor','The customer’s driver','No one'],'Responsible reviewer.'),
C('Can an old revision remain in the active folder?','No',['Yes, always','Only if printed','The note says it is compulsory'],'Debe archivarse.'),
C('What should staff do if uncertain?','Ask the design supervisor',['Guess the revision','Delete the newest file','Ignore the policy'],'Consultar responsable.'),
C('Is printing required?','No',['Yes','Only for visitors','It is forbidden'],'Printing is optional.')],{passage:'Before releasing a revised drawing, staff must obtain approval from the responsible reviewer. Previous revisions must be archived, not left in the active project folder. If you are unsure which file is current, you should ask the design supervisor. Printing the documents is optional.'}),
B(6,'passive-fill','fill','Passive voice in manufacturing','Complete the second sentence using the passive voice.',[
F('They check the dimensions every day. The dimensions ___ every day.','are checked','Present passive: are + checked.'),
F('The supplier delivered the parts yesterday. The parts ___ yesterday.','were delivered','Past passive: were + delivered.'),
F('The team will update the drawing. The drawing ___ .','will be updated','Future passive.'),
F('The inspector has approved the component. The component ___ .','has been approved','Present perfect passive.'),
F('They must test the sample. The sample ___ .','must be tested','Modal passive.')]),
B(6,'passive-mixed','fill','Production and quality reports','Use the correct form of the passive verb in brackets.',[
F('The package ___ (damage) during transport last week.','was damaged','Past simple passive.'),
F('The samples ___ (inspect) at the moment.','are being inspected','Present continuous passive.'),
F('The invoices ___ (send) already.','have been sent','Present perfect passive.'),
F('The revised documents ___ (receive) tomorrow.','will be received','Future passive.'),
F('Aluminium ___ (use) for many lightweight components.','is used','Present simple passive.')]),
B(6,'passive-transform','transform','Rewrite the active sentences','Rewrite each sentence in the passive voice. Omit the agent.',[
F('They inspect the components every morning.','The components are inspected every morning.','Present passive.'),
F('The supplier shipped the order on Monday.','The order was shipped on Monday.','Past passive.'),
F('The manager will approve the report.','The report will be approved.','Future passive.'),
F('They have replaced the faulty shaft.','The faulty shaft has been replaced.','Present perfect passive.'),
F('The technician must check the tolerance.','The tolerance must be checked.','Modal passive.')]),
B(6,'complaint-cloze','cloze','A formal complaint','Complete the complaint using the words in the box.',[
F('Gap 1','complain','Complain about: reclamar por.'),
F('Gap 2','damaged','Damaged: dañado.'),
F('Gap 3','replacement','Replacement: sustitución.'),
F('Gap 4','attached','Attached: adjunto.'),
F('Gap 5','reply','Reply: respuesta.')],{passage:'Dear Sir or Madam,\nI am writing to [1] about order 64. Two components arrived [2] and cannot be accepted. I would appreciate a [3]. Photographs are [4] to this email. I look forward to your [5].',bank:['complain','damaged','replacement','attached','reply']}),
B(6,'passive-match','match','Active and passive sentences','Match each active sentence with its passive equivalent.',[
M('They manufacture the brackets.','The brackets are manufactured.','Present passive.'),
M('They repaired the machine.','The machine was repaired.','Past passive.'),
M('They will deliver the order.','The order will be delivered.','Future passive.'),
M('They have checked the report.','The report has been checked.','Perfect passive.'),
M('They must approve the design.','The design must be approved.','Modal passive.')],{shared:['The brackets are manufactured.','The machine was repaired.','The order will be delivered.','The report has been checked.','The design must be approved.']}),
B(6,'complaint-choice','choice','Choose polite complaint language','Choose the best expression.',[
C('I am writing to complain ___ the delay.','about',['for','at','to'],'Complain about.'),
C('We apologise ___ the inconvenience.','for',['about to','by','of'],'Apologise for.'),
C('The package ___ yesterday.','was damaged',['is damage','were damaged','has damage'],'Past passive singular.'),
C('We would appreciate a ___.','replacement',['replace','replacing it was','replaced yesterday'],'Replacement: sustantivo.'),
C('The problem will ___ promptly.','be resolved',['resolved','being resolve','be resolve'],'Will be + participio.')]),
B(6,'complaint-reading','reading','A response to a customer','Read the response and answer the questions.',[
C('What was the problem?','Two brackets were damaged',['A drawing was lost','The price was incorrect','A payment was refused'],'Dos soportes dañados.'),
C('What has the company offered?','Two replacements',['A training course','A new CAD licence','A discount only'],'Dos reemplazos.'),
C('When will the replacements be sent?','On Wednesday',['On Monday','On Friday','Next month'],'Wednesday.'),
C('How does the company respond?','Politely and with a solution',['It refuses to reply','It blames the customer','It cancels all future orders'],'Ofrece solución y disculpa.')],{passage:'Dear Mr Santos,\nThank you for contacting us about order 64. We apologise that two brackets were damaged during transport. We have arranged two replacement brackets, which will be sent on Wednesday at no additional cost. Please contact us if you need further information.\nKind regards, Customer Service'}),
B(7,'comparison-fill','fill','Comparative and superlative adjectives','Complete each sentence with the correct form of the adjective in brackets.',[
F('This plate is ___ (thick) than that one.','thicker','Comparativo corto: -er.'),
F('The new method is ___ (efficient) than the previous one.','more efficient','Adjetivo largo: more.'),
F('This is the ___ (small) component in the assembly.','smallest','Superlativo corto: -est.'),
F('Our latest result is ___ (good) than the previous result.','better','Good → better.'),
F('It is the ___ (bad) defect we have found.','worst','Bad → worst.')]),
B(7,'comparison-fill-2','fill','Comparisons of products and processes','Complete the sentences. Pay attention to than and the.',[
F('This instrument is ___ (accurate) than the older model.','more accurate','More + adjetivo largo.'),
F('The new housing is ___ (heavy) than expected.','heavier','Y → ier.'),
F('This is the ___ (expensive) item in the quotation.','most expensive','The most + adjetivo.'),
F('The new workspace is ___ (safe) than the old one.','safer','Safe → safer.'),
F('The instruction is ___ (easy) to understand than the original.','easier','Easy → easier.')]),
B(7,'compare-transform','transform','Correct the mistakes','Rewrite the sentences correctly.',[
F('This part is more lighter than the old one.','This part is lighter than the old one.','No combinar more y -er.'),
F('It is the most small component.','It is the smallest component.','Adjetivo corto: the smallest.'),
F('This is the goodest design.','This is the best design.','Good → best.'),
F('The new process is more fast.','The new process is faster.','Fast → faster.'),
F('This tool is accurate than the other one.','This tool is more accurate than the other one.','More accurate.')]),
B(7,'safety-cloze','cloze','Workplace documents','Complete the text using the words in the box.',[
F('Gap 1','policy','Policy: política de empresa.'),
F('Gap 2','procedure','Procedure: procedimiento.'),
F('Gap 3','hazards','Hazards: peligros.'),
F('Gap 4','equipment','Equipment: equipo.'),
F('Gap 5','incident','Incident: incidente.')],{passage:'A company [1] sets general rules. A [2] describes the steps to follow. A risk assessment identifies [3] and evaluates risks. PPE means personal protective [4]. If something goes wrong, staff should follow the [5] reporting procedure.',bank:['policy','procedure','hazards','equipment','incident']}),
B(7,'safety-match','match','Safety and documentation terms','Match each term with its definition.',[
M('PPE','Equipment designed to protect the wearer','Equipo de protección individual.'),
M('Risk assessment','An evaluation of hazards and risks','Evaluación de riesgos.'),
M('Near miss','An event that could have caused harm','Incidente potencial sin daño.'),
M('Manual','A document explaining how to use a product','Manual.'),
M('Ergonomics','Adapting work and equipment to people','Ergonomía.')],{shared:['Equipment designed to protect the wearer','An evaluation of hazards and risks','An event that could have caused harm','A document explaining how to use a product','Adapting work and equipment to people']}),
B(7,'comparison-choice','choice','Choose the most suitable adjective','Choose the correct comparative or superlative form.',[
C('This model is ___ than the earlier one.','more reliable',['reliabler','most reliable','reliable than than'],'More reliable.'),
C('That is the ___ route to the office.','shortest',['shorter than','most short','short'],'The shortest.'),
C('The revised instructions are ___ to follow.','easier',['more easier','easiest than','easyer'],'Easy → easier.'),
C('The results are ___ than yesterday.','worse',['badder','worst','more bad'],'Bad → worse.'),
C('The new machine is ___ as the old one.','as heavy',['more heavy as','the heaviest','heavier as'],'As + adjective + as.')]),
B(7,'policy-reading','reading','Company training notice','Read the notice and answer the questions.',[
C('Who must attend the induction?','New employees',['Only customers','Only managers','All suppliers abroad'],'Nuevos trabajadores.'),
C('What does the notice say about PPE?','Follow the approved risk assessment requirements',['PPE is never necessary','Choose any equipment','Wear the same equipment for every task'],'Según evaluación del riesgo.'),
C('Who can answer questions?','The supervisor',['The delivery driver','A customer','A job applicant'],'Supervisor.'),
C('What is the main purpose of the notice?','Explain workplace induction and safety documentation',['Advertise a product','Request a refund','Arrange a holiday'],'Información de acogida y seguridad.')],{passage:'All new employees must attend the workplace induction before starting their duties. During the session, they will receive information about company policies, reporting procedures and workplace risks. Staff must follow the PPE requirements identified in the approved risk assessments. Questions should be raised with the supervisor.'})
];
const TECH_SETS=[
{g:'draw',title:'Reading a technical drawing',words:['revision','title block','section view','diameter','chamfer'],defs:['The current version of a document','The area containing drawing identification details','A view showing the interior of a cut object','The distance across a circle through its centre','A sloping edge feature'],text:'The [1] identifies the drawing version. The [2] also contains the drawing number. A [3] shows the inside of the component. The hole [4] is 20 mm. A [5] is specified on the edge.',read:'The latest drawing of a bracket is revision C. Its title block states that the dimensions are in millimetres. A sectional view shows a blind hole with a diameter of 12 mm. The previous revision remains archived.',qa:[['Which revision is current?','C',['A','B','D']],['What units are used?','Millimetres',['Inches','Centimetres','Metres']],['What kind of hole is shown?','Blind hole',['Through hole','Threaded hole','Countersink']]]},
{g:'dim',title:'Dimensional inspection',words:['tolerance','micrometer','surface finish','nominal size','inspection'],defs:['The permitted variation in a specified dimension','A precision measuring instrument','The condition of a manufactured surface','The reference dimension specified in a design','A check that a product meets requirements'],text:'The drawing specifies a [1] for the shaft diameter. The [2] is a measuring instrument. The required [3] is stated separately. The [4] is the reference dimension. The quality team records the final [5].',read:'A drawing specifies a shaft diameter of 20.00 mm with an acceptable range from 19.98 to 20.02 mm. Three measured diameters are 19.99, 20.01 and 20.04 mm. The inspector records the results. Only the third measurement is outside the stated dimensional range.',qa:[['What is the nominal diameter?','20.00 mm',['19.98 mm','20.04 mm','20.02 mm']],['Which measured diameter is outside the range?','20.04 mm',['19.99 mm','20.01 mm','20.00 mm']],['Who records the results?','The inspector',['The job applicant','The supplier’s driver','The accountant']]]},
{g:'mat',title:'Materials and properties',words:['density','hardness','corrosion','ductility','alloy'],defs:['Mass per unit volume','Resistance to indentation','Deterioration due to chemical or electrochemical reaction','Ability to deform plastically in tension','A material made by combining elements, at least one of which is a metal'],text:'Mass divided by volume is [1]. Resistance to indentation is [2]. A material may require protection from [3]. The ability to undergo plastic deformation in tension is [4]. Brass is an [5] of copper and zinc.',read:'The design team is comparing two materials for a housing: carbon steel and aluminium alloy. The reference documents state that the aluminium alloy has lower density, while the selected steel has higher tensile strength. The final choice must consider the actual load, corrosion conditions and manufacturing cost.',qa:[['What has the lower density in the comparison?','Aluminium alloy',['Carbon steel','Both are identical','The housing itself']],['What property is higher for the selected steel?','Tensile strength',['Density of aluminium','Ductility in every case','Electrical voltage']],['What must the final choice consider?','Load, corrosion and cost',['Colour only','Job title','Delivery address only']]]},
{g:'machine',title:'Machining vocabulary',words:['lathe','milling machine','drill bit','workpiece','deburring'],defs:['A machine used for turning','A machine using rotating cutters','A tool used to make a drilled hole','The material or part being processed','Removal of unwanted burrs'],text:'Turning is typically carried out on a [1]. A [2] uses rotating cutters. A [3] is a tool for drilling. The part being processed is the [4]. Removing unwanted raised edges is called [5].',read:'An engineering report describes the manufacturing route for a metal part. Turning produces the cylindrical features. Milling creates a flat surface. Drilling creates the hole, and the final inspection checks the dimensions. The report notes that a burr was removed before acceptance.',qa:[['Which process produces the cylindrical features?','Turning',['Casting','Milling the flat surface','Painting']],['Which process creates the flat surface?','Milling',['Turning the cylinder','Drilling','Inspection']],['What is removed before acceptance?','A burr',['The drawing','The invoice','The job title']]]},
{g:'parts',title:'Mechanical assembly',words:['bearing','coupling','washer','keyway','blind hole'],defs:['A component supporting relative motion','A device connecting two shafts','A ring used under a fastener','A slot for a key','A hole that does not go through the part'],text:'A [1] supports relative motion. A [2] connects two shafts. A [3] can distribute load under a nut. The drawing shows a [4] for a key. A [5] stops inside the component.',read:'The assembly consists of a shaft, two ball bearings and a housing. A key connects the shaft to the gear. The housing has four through holes for bolts. The revised drawing adds a seal to help prevent leakage.',qa:[['How many ball bearings are listed?','Two',['One','Three','Four']],['What connects the shaft to the gear?','A key',['A gasket','A pulley','A washer']],['What does the revised drawing add?','A seal',['A second gear','A new shaft','A blind hole']]]},
{g:'forming',title:'Sheet metal and production',words:['sheet metal','press brake','punching','welding','batch'],defs:['Metal in thin flat form','A machine commonly used for bending sheet','A process creating holes with a punch and die','A joining process producing a weld','A group of products made or handled together'],text:'The cover is made from [1]. A [2] can bend the sheet. [3] creates holes with a punch and die. [4] joins components by a welding process. The supplier will deliver one [5] of 100 covers.',read:'A workshop is preparing a batch of 80 sheet-metal covers. The flat profiles are produced by laser cutting, followed by forming. The drawing specifies two bends and four holes. The batch will be inspected before shipment, and rejected covers will be recorded separately.',qa:[['How many covers are required?','80',['8','18','100']],['How are the flat profiles produced?','Laser cutting',['Casting','Turning','Painting']],['What happens before shipment?','Inspection',['A job interview','An invoice is deleted','The drawings are discarded']]]},
{g:'safety',title:'Safety documentation',words:['hazard','PPE','risk assessment','near miss','maintenance'],defs:['A potential source of harm','Personal protective equipment','A process for identifying hazards and evaluating risks','An event that could have caused harm','Work intended to maintain equipment condition'],text:'A [1] is a potential source of harm. [2] refers to personal protective equipment. A [3] helps identify hazards and evaluate risks. A [4] is an event that could have caused harm. The workshop records scheduled [5].',read:'The workshop notice reminds employees to report incidents and near misses. It states that maintenance records must be kept up to date and that staff must follow the approved risk assessment. The safety manager will review reports during the next meeting.',qa:[['What must employees report?','Incidents and near misses',['Only completed orders','Only job interviews','Nothing']],['Which records must be up to date?','Maintenance records',['Customer birthdays','CVs','Sales flyers']],['Who will review the reports?','The safety manager',['The customer','The delivery driver','A job applicant']]]},
{g:'office',title:'Orders and professional documents',words:['quotation','purchase order','invoice','delivery note','deadline'],defs:['An offer stating a price','A document requesting goods or services','A document requesting payment','A document accompanying delivered goods','The latest date or time for completing something'],text:'The supplier sends a [1] with the proposed price. The buyer creates a [2]. After supply, the seller sends an [3] for payment. A [4] accompanies the goods. The project [5] is Friday.',read:'A purchasing assistant requested a quotation for 40 metal brackets. After approval, she sent a purchase order. The supplier confirmed that the parts would be delivered on Thursday. The delivery note will accompany the goods, and the invoice will be sent by email.',qa:[['How many brackets were requested?','40',['4','14','44']],['What document was sent after approval?','A purchase order',['A CV','A safety data sheet','A cover letter']],['How will the invoice arrive?','By email',['With the job advert','By telephone only','It will not arrive']]]}
];
for(const t of TECH_SETS){
  BIRT_EXERCISES.push(
    B(8,t.g+'-cloze','cloze',t.title,'Complete the text with the terms in the box.',t.words.map((a,i)=>F('Gap '+(i+1),a,((VOCAB.find(v=>v.en.toLowerCase()===a.toLowerCase()&&v.group===t.g)?.es)??t.defs[i]))),{group:t.g,passage:t.text,bank:t.words}),
    B(8,t.g+'-match','match',t.title+' — definitions','Match each term with its correct definition.',t.words.map((a,i)=>M(a,t.defs[i],(VOCAB.find(v=>v.en.toLowerCase()===a.toLowerCase()&&v.group===t.g)?.es)??a)),{group:t.g,shared:t.defs}),
    B(8,t.g+'-reading','reading',t.title+' — reading','Read the text and choose the correct answers.',t.qa.map(([q,a,w])=>C(q,a,w,'La respuesta aparece en el texto: '+a+'.')),{group:t.g,passage:t.read})
  );
}
BIRT_EXERCISES.push(
 B(8,'mixed-work-1','fill','Mixed grammar — work and design','Complete the sentences. Choose the correct tense or structure from the context.',[
  F('Every Friday, the designer ___ (check) the project status.','checks','Rutina: present simple.'),
  F('At the moment, they ___ (review) the prototype.','are reviewing','Present continuous.'),
  F('The order ___ (deliver, passive) yesterday.','was delivered','Past passive.'),
  F('We ___ (not finish) the report yet.','have not finished|haven’t finished','Present perfect.'),
  F('If we receive the file tomorrow, we ___ (send) a reply.','will send','First conditional.')],{group:'office'}),
 B(8,'mixed-work-2','fill','Mixed grammar — communication','Complete the sentences using the correct form.',[
  F('She ___ (prepare) her CV when the phone rang.','was preparing','Past continuous.'),
  F('We ___ (decide) to change the design last Tuesday.','decided','Past simple.'),
  F('This tool is ___ (useful) than the previous one.','more useful','Comparativo.'),
  F('If I had the latest drawing, I ___ (review) it.','would review','Second conditional.'),
  F('Could you ___ (confirm) the order, please?','confirm','Modal + infinitivo.')],{group:'office'}),
 B(8,'mixed-drawing','fill','Mixed grammar — engineering drawing','Complete the sentences with the correct forms.',[
  F('The drawings ___ (approve, passive) every Friday.','are approved','Present passive.'),
  F('She ___ (work) with CAD since 2023.','has worked|has been working','Present perfect.'),
  F('The engineers ___ (update) the assembly drawing right now.','are updating','Present continuous.'),
  F('This is the ___ (clear) version so far.','clearest','Superlativo.'),
  F('If they had checked the dimensions, they ___ (notice) the difference.','would have noticed','Third conditional.')],{group:'draw'}),
 B(8,'mixed-fabrication','fill','Mixed grammar — manufacturing','Complete the sentences without choosing a tense in advance.',[
  F('The brackets ___ (manufacture, passive) last month.','were manufactured','Past passive.'),
  F('The team ___ (not use) this method every day.','does not use|doesn’t use','Present simple.'),
  F('Our new process is ___ (fast) than the earlier one.','faster','Comparativo.'),
  F('If the inspection is successful, the batch ___ (ship, passive) on Friday.','will be shipped','First conditional + passive.'),
  F('The technician must ___ (report) the result.','report','Modal + base.')],{group:'forming'})
);
ALL.push(...BIRT_EXERCISES);
