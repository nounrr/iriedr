



import news1 from "@/assets/news-1.jpg";
import news2 from "@/assets/news-2.jpg";
import news3 from "@/assets/news-3.jpg";
import news4 from "@/assets/news-4.jpg";
import news5 from "@/assets/news-5.jpg";
import news6 from "@/assets/news-6.jpg";
import reviewFeatured from "@/assets/review-featured.jpg";
import importNewsImgSorted0 from "@/assets/news_img_s_0.jpg";
import importNewsImgSorted1 from "@/assets/news_img_s_1.jpeg";
import importNewsImgSorted2 from "@/assets/news_img_s_2.jpg";
import importNewsImgSorted3 from "@/assets/news_img_s_3.jpg";
import importNewsImgSorted4 from "@/assets/news_img_s_4.avif";
import importNewsImgSorted5 from "@/assets/news_img_s_5.webp";
import importNewsImgSorted9 from "@/assets/news_img_s_9.jpg";
import importNewsImgSorted14 from "@/assets/news_img_s_14.jpg";
import importNewsImgSorted22 from "@/assets/news_img_s_22.png";
import importNewsImgSorted23 from "@/assets/news_img_s_23.png";
import importNewsImgSorted24 from "@/assets/news_img_s_24.jpg";
import importNewsImgSorted25 from "@/assets/news_img_s_25.jpg";

import newsNew0 from "@/assets/news_new_0.jpg";
import newsNew1 from "@/assets/news_new_1.jpg";
import newsNew2 from "@/assets/news_new_2.jpg";
import newsNew3 from "@/assets/news_new_3.jpg";
import newsNew4 from "@/assets/news_new_4.jpg";
import newsNew5 from "@/assets/news_new_5.jpg";
import newsNew6 from "@/assets/news_new_6.jpeg";
import newsNew7 from "@/assets/news_new_7.jpeg";
import newsNew8 from "@/assets/news_new_8.jpg";
import newsNew9 from "@/assets/news_new_9.jpg";
import newsNew10 from "@/assets/news_new_10.jpg";
import newsNew11 from "@/assets/news_new_11.jpg";
import newsNew12 from "@/assets/news_new_12.jpeg";
import newsMore33 from "@/assets/news_more_33.jpeg";
import newsMore34 from "@/assets/news_more_34.jpeg";
import newsMore35 from "@/assets/news_more_35.jpeg";
import newsMore36 from "@/assets/news_more_36.jpeg";
import newsMore37 from "@/assets/news_more_37.jpeg";
import newsMore38 from "@/assets/news_more_38.jpeg";
import newsMore39 from "@/assets/news_more_39.jpeg";
import newsMore40 from "@/assets/news_more_40.jpeg";
import newsMore41 from "@/assets/news_more_41.jpeg";
import newsMore42 from "@/assets/news_more_42.jpeg";
import newsMore43 from "@/assets/news_more_43.jpeg";




export type LocalizedString = {
  fr: string;
  en: string;
  es?: string;
  it?: string;
  ar?: string;
};

export type LocalizedBody = {
  fr: string[];
  en: string[];
  es?: string[];
  it?: string[];
  ar?: string[];
};

export type Article = {
  id: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  image: string;
  category: "Racing" | "New Bikes" | "Electric" | "Safety";
  readTime: string;
  body: LocalizedBody;
  extraImages?: string[];
};

export const getLocalized = <T>(obj: { fr: T; en: T; es?: T; it?: T; ar?: T }, lang: string): T => {
  const l = lang.slice(0, 2) as keyof typeof obj;
  return obj[l] || obj.fr;
};





export const articles: Article[] = [
{
    "id": "from-paris-to-morocco-one-foot-rider-shares-an-inspiring-story-of-resilience-and-road-safety",
    "title": {
        "fr": "De Paris au Maroc : One Foot Rider partage une histoire inspirante de résilience et de sécurité routière",
        "en": "From Paris to Morocco: One Foot Rider Shares an Inspiring Story of Resilience and Road Safety",
        "es": "De París a Marruecos: One Foot Rider comparte una historia inspiradora de resiliencia y seguridad vial",
        "it": "Da Parigi al Marocco: One Foot Rider condivide una storia ispiratrice di resilienza e sicurezza stradale",
        "ar": "من باريس إلى المغرب: One Foot Rider يشارك قصة ملهمة عن الصمود والسلامة الطرقية"
    },
    "excerpt": {
        "fr": "La communauté marocaine de la moto s'est récemment réunie lors d'un grand événement dédié à la fraternité et à la sécurité routière. Parmi les nombreux motards passionnés présents, un homme s'est distingué, attirant la foule avec sa puissante histoire de résilience : Ilyas, largement connu dans la communauté sous le nom de One Foot Rider.\nVenu spécialement de France pour participer au rassemblement, Ilyas nous a accordé une interview exclusive pour raconter comment un accident qui a bouleversé sa vie s'est transformé en une mission de promotion de la conduite responsable.",
        "en": "The Moroccan motorcycle community recently gathered for a major event focused on fellowship and road safety. Among the many passionate riders in attendance, one individual stood out, drawing a crowd with his powerful story of resilience: Ilyas, widely known within the biking community as One Foot Rider.\nTraveling all the way from France to take part in the gathering, Ilyas sat down for an exclusive interview to share how a life-altering accident transformed into a mission to advocate for responsible riding.",
        "es": "La comunidad motociclista marroquí se reunió recientemente en un gran evento dedicado a la fraternidad y la seguridad vial. Entre los numerosos motociclistas apasionados presentes, una persona destacó, atrayendo a la multitud con su poderosa historia de resiliencia: Ilyas, ampliamente conocido en la comunidad como One Foot Rider.\nTras viajar desde Francia para participar en el encuentro, Ilyas nos concedió una entrevista exclusiva para contar cómo un accidente que cambió su vida se transformó en una misión para promover la conducción responsable.",
        "it": "La comunità motociclistica marocchina si è recentemente riunita per un grande evento dedicato alla fratellanza e alla sicurezza stradale. Tra i tanti motociclisti appassionati presenti, una persona si è distinta, attirando la folla con la sua potente storia di resilienza: Ilyas, ampiamente conosciuto nella comunità come One Foot Rider.\nArrivato dalla Francia per partecipare al raduno, Ilyas ci ha concesso un'intervista esclusiva per raccontare come un incidente che gli ha cambiato la vita si sia trasformato in una missione a favore della guida responsabile.",
        "ar": "اجتمع مجتمع الدراجات النارية المغربي مؤخرًا في حدث كبير كرّس للأخوة والسلامة الطرقية. ومن بين العديد من السائقين الشغوفين الحاضرين، برز رجل واحد جذب الحشود بقصته المؤثرة عن الصمود: إلياس، المعروف على نطاق واسع في مجتمع الدراجين باسم One Foot Rider.\nوبعد أن قطع الطريق كاملة من فرنسا للمشاركة في التجمع، خصّنا إلياس بمقابلة حصرية ليروي كيف تحوّل حادث غيّر مجرى حياته إلى رسالة للدعوة إلى القيادة المسؤولة."
    },
    "image": newsMore33,
    "category": "New Bikes",
    "readTime": "2 min",
    "body": {
        "fr": [
            "La communauté marocaine de la moto s'est récemment réunie lors d'un grand événement dédié à la fraternité et à la sécurité routière. Parmi les nombreux motards passionnés présents, un homme s'est distingué, attirant la foule avec sa puissante histoire de résilience : Ilyas, largement connu dans la communauté sous le nom de One Foot Rider.\nVenu spécialement de France pour participer au rassemblement, Ilyas nous a accordé une interview exclusive pour raconter comment un accident qui a bouleversé sa vie s'est transformé en une mission de promotion de la conduite responsable.",
            "Un parcours bouleversé, mais jamais arrêté",
            "Ilyas, un motard marocain originaire d'Oujda, vit et roule en France depuis des années. En 2023, alors qu'il roulait sur sa BMW GS, il a été victime d'un grave accident de moto. Le choc a été dévastateur et a finalement entraîné l'amputation de la partie inférieure de sa jambe.\nAujourd'hui, Ilyas roule avec une prothèse. Alors qu'une blessure d'une telle ampleur pousse beaucoup à abandonner définitivement la moto, Ilyas a refusé de renoncer à sa passion.",
            "« Quand un événement comme un accident survient, je ne pense pas qu'une personne doive simplement abandonner et dire que c'est fini », confie Ilyas. « Il faut continuer, partager sa passion et aller de l'avant. »",
            "En apprenant qu'un rassemblement régional dédié à la moto et à la sécurité routière se tenait au Maroc, il a su qu'il devait y être. Parti de Paris un jeudi, il a traversé la France puis passé deux jours à parcourir l'Espagne avant de rejoindre Tanger, prouvant que les limites physiques ne peuvent entraver un esprit déterminé.",
            "Partager la route : un appel au respect mutuel",
            "Pour Ilyas, participer à l'événement ne se résumait pas au plaisir de rouler ; il s'agissait de transmettre un message essentiel à la communauté. Il souligne que si la moto est une belle passion, la route exige un changement collectif de mentalité.\n* Coexister avec les voitures : Ilyas rappelle que les motards partagent l'asphalte avec des véhicules bien plus imposants. « Nous devons partager la route avec les automobilistes », affirme-t-il, rappelant que les voitures et les camions ont des angles morts et une masse nettement supérieure.\n* La responsabilité du motard : être « motard » implique le devoir d'adopter une conduite défensive et d'être hyper-vigilant. Les motards doivent assumer l'entière responsabilité de leur propre sécurité en anticipant les erreurs des autres conducteurs.\n* La résilience de la communauté : pour ceux qui ont été victimes d'accidents, Ilyas est l'exemple vivant que la vie continue, et la communauté moto constitue un solide système de soutien pour aider les motards à se reconstruire et à retrouver leur élan.",
            "Des conseils essentiels pour les nouveaux motards",
            "Interrogé sur les conseils qu'il donnerait à la nouvelle génération de motocyclistes qui prend la route, Ilyas a livré une sagesse pratique, durement acquise :\n1. Ne jamais dépasser ses limites\nLes nouveaux motards essaient souvent de suivre des groupes plus expérimentés ou de pousser leur moto à l'extrême trop rapidement. Ilyas conseille de rester bien dans sa zone de confort et d'ignorer l'ego.\n2. Avancer étape par étape\nAcquérir une véritable expérience prend du temps. Il encourage les débutants à commencer doucement, à prendre confiance sur des routes familières et à entreprendre progressivement des trajets plus longs et plus complexes en dehors des grandes villes.\n3. Aborder la route avec prudence\nLa route est imprévisible. Entre les camions rapides, les conditions météo changeantes et les arrêts soudains, la vigilance est le meilleur équipement de protection du motard.",
            "Le voyage d'Ilyas de Paris au Maroc témoigne du fait que l'esprit d'un vrai motard ne peut être brisé. Son histoire est un rappel profond pour toute la communauté des motards : chérissez la passion, respectez la machine et, surtout, veillez les uns sur les autres sur la route."
        ],
        "en": [
            "The Moroccan motorcycle community recently gathered for a major event focused on fellowship and road safety. Among the many passionate riders in attendance, one individual stood out, drawing a crowd with his powerful story of resilience: Ilyas, widely known within the biking community as One Foot Rider.\nTraveling all the way from France to take part in the gathering, Ilyas sat down for an exclusive interview to share how a life-altering accident transformed into a mission to advocate for responsible riding.",
            "A Journey Altered, But Not Stopped",
            "Ilyas, a Moroccan rider originally from Oujda, has lived and ridden in France for years. In 2023, while riding his BMW GS, he was involved in a severe motorcycle accident. The crash was devastating and ultimately resulted in the amputation of his lower leg.\nToday, Ilyas rides with a prosthetic limb. While an injury of that magnitude causes many to leave motorcycles behind for good, Ilyas refused to let go of his passion.",
            "\"When an event like an accident happens, I don't think a person should just give up and say it's over,\" Ilyas shared. \"You have to continue, share your passion, and keep moving forward.\"",
            "Hearing about the regional gathering in Morocco dedicated to biking and road safety, he knew he had to be there. He departed from Paris on a Thursday, riding across France and spending two days traversing Spain before crossing over into Tangier, proving that physical limitations cannot bound a determined spirit.",
            "Sharing the Road: A Call for Mutual Respect",
            "For Ilyas, attending the event wasn't just about enjoying the ride; it was about delivering a vital message to the community. He emphasizes that while motorcycling is a beautiful passion, the open road requires a collective shift in mindset.\n* Coexisting with Cars: Ilyas noted that bikers must remember they share the asphalt with much larger vehicles. \"We have to share the road with motorists,\" he stated, reminding riders that cars and trucks have blind spots and significantly more mass.\n* Rider Responsibility: Being a \"motard\" comes with the duty of being defensive and hyper-aware. Bikers must take ultimate responsibility for their own safety by anticipating the mistakes of other drivers.\n* Community Resilience: For those who have suffered from accidents, Ilyas serves as a living example that life continues, and the biking community stands as a strong support system to help riders heal and rediscover their drive.",
            "Crucial Advice for New Riders",
            "When asked what counsel he would give to the new generation of motorcyclists hitting the roads, Ilyas offered practical, hard-earned wisdom:\n1. Never Exceed Your Limits\nNew riders often try to keep up with more experienced groups or push their bikes to the absolute edge too quickly. Ilyas advises staying well within your comfort zone and ignoring ego.\n2. Take It Step by Step\nGaining true experience takes time. He encourages beginners to start slowly, build confidence on familiar roads, and gradually take on longer, more complex road trips outside of major cities.\n3. Treat the Road with Caution\nThe road is unpredictable. Between fast-moving trucks, changing weather conditions, and sudden stops, vigilance is a rider's best piece of protective gear.",
            "Ilyas’s journey from Paris to Morocco is a testament to the fact that a true rider's spirit cannot be broken. His story serves as a profound reminder to the entire riders community: cherish the passion, respect the machine, and above all, look out for one another on the road."
        ],
        "es": [
            "La comunidad motociclista marroquí se reunió recientemente en un gran evento dedicado a la fraternidad y la seguridad vial. Entre los numerosos motociclistas apasionados presentes, una persona destacó, atrayendo a la multitud con su poderosa historia de resiliencia: Ilyas, ampliamente conocido en la comunidad como One Foot Rider.\nTras viajar desde Francia para participar en el encuentro, Ilyas nos concedió una entrevista exclusiva para contar cómo un accidente que cambió su vida se transformó en una misión para promover la conducción responsable.",
            "Un camino alterado, pero no detenido",
            "Ilyas, un motociclista marroquí originario de Oujda, vive y conduce en Francia desde hace años. En 2023, mientras conducía su BMW GS, sufrió un grave accidente de moto. El impacto fue devastador y finalmente resultó en la amputación de la parte inferior de su pierna.\nHoy, Ilyas conduce con una prótesis. Aunque una lesión de esa magnitud lleva a muchos a abandonar la moto para siempre, Ilyas se negó a renunciar a su pasión.",
            "«Cuando ocurre algo como un accidente, no creo que una persona deba simplemente rendirse y decir que se acabó», compartió Ilyas. «Hay que continuar, compartir tu pasión y seguir adelante.»",
            "Al enterarse del encuentro regional en Marruecos dedicado al motociclismo y la seguridad vial, supo que tenía que estar allí. Salió de París un jueves, cruzó Francia y pasó dos días atravesando España antes de llegar a Tánger, demostrando que las limitaciones físicas no pueden frenar a un espíritu decidido.",
            "Compartir la carretera: un llamado al respeto mutuo",
            "Para Ilyas, asistir al evento no era solo disfrutar del viaje; se trataba de transmitir un mensaje vital a la comunidad. Subraya que, si bien el motociclismo es una hermosa pasión, la carretera exige un cambio colectivo de mentalidad.\n* Convivir con los coches: Ilyas señaló que los motociclistas deben recordar que comparten el asfalto con vehículos mucho más grandes. «Tenemos que compartir la carretera con los automovilistas», afirmó, recordando que los coches y camiones tienen puntos ciegos y mucha más masa.\n* Responsabilidad del motociclista: ser «motard» conlleva el deber de conducir a la defensiva y estar hiperalerta. Los motociclistas deben asumir la responsabilidad última de su propia seguridad anticipando los errores de los demás conductores.\n* Resiliencia de la comunidad: para quienes han sufrido accidentes, Ilyas es un ejemplo vivo de que la vida continúa, y la comunidad motociclista es un sólido sistema de apoyo para ayudar a los motociclistas a sanar y redescubrir su impulso.",
            "Consejos cruciales para nuevos motociclistas",
            "Al preguntarle qué consejo daría a la nueva generación de motociclistas que sale a la carretera, Ilyas ofreció una sabiduría práctica y ganada con esfuerzo:\n1. Nunca superes tus límites\nLos nuevos motociclistas a menudo intentan seguir el ritmo de grupos más experimentados o llevar sus motos al límite demasiado pronto. Ilyas aconseja mantenerse dentro de la zona de confort e ignorar el ego.\n2. Ve paso a paso\nGanar verdadera experiencia lleva tiempo. Anima a los principiantes a empezar despacio, ganar confianza en carreteras conocidas y asumir gradualmente viajes más largos y complejos fuera de las grandes ciudades.\n3. Trata la carretera con precaución\nLa carretera es impredecible. Entre camiones veloces, condiciones meteorológicas cambiantes y frenazos repentinos, la vigilancia es el mejor equipo de protección de un motociclista.",
            "El viaje de Ilyas de París a Marruecos es un testimonio de que el espíritu de un verdadero motociclista no puede romperse. Su historia es un profundo recordatorio para toda la comunidad: valora la pasión, respeta la máquina y, sobre todo, cuidaos unos a otros en la carretera."
        ],
        "it": [
            "La comunità motociclistica marocchina si è recentemente riunita per un grande evento dedicato alla fratellanza e alla sicurezza stradale. Tra i tanti motociclisti appassionati presenti, una persona si è distinta, attirando la folla con la sua potente storia di resilienza: Ilyas, ampiamente conosciuto nella comunità come One Foot Rider.\nArrivato dalla Francia per partecipare al raduno, Ilyas ci ha concesso un'intervista esclusiva per raccontare come un incidente che gli ha cambiato la vita si sia trasformato in una missione a favore della guida responsabile.",
            "Un percorso stravolto, ma mai fermato",
            "Ilyas, un motociclista marocchino originario di Oujda, vive e guida in Francia da anni. Nel 2023, mentre era in sella alla sua BMW GS, è rimasto coinvolto in un grave incidente motociclistico. Lo schianto è stato devastante e ha portato all'amputazione della parte inferiore della gamba.\nOggi Ilyas guida con una protesi. Mentre un infortunio di tale portata spinge molti ad abbandonare per sempre la moto, Ilyas si è rifiutato di rinunciare alla sua passione.",
            "«Quando accade un evento come un incidente, non credo che una persona debba semplicemente arrendersi e dire che è finita», ha raccontato Ilyas. «Bisogna continuare, condividere la propria passione e andare avanti.»",
            "Venuto a conoscenza del raduno regionale in Marocco dedicato alla moto e alla sicurezza stradale, ha capito che doveva esserci. È partito da Parigi un giovedì, attraversando la Francia e trascorrendo due giorni ad attraversare la Spagna prima di sbarcare a Tangeri, dimostrando che i limiti fisici non possono fermare uno spirito determinato.",
            "Condividere la strada: un appello al rispetto reciproco",
            "Per Ilyas, partecipare all'evento non significava solo godersi la guida; si trattava di trasmettere un messaggio vitale alla comunità. Sottolinea che, sebbene la moto sia una splendida passione, la strada richiede un cambiamento collettivo di mentalità.\n* Convivere con le auto: Ilyas ha ricordato che i motociclisti condividono l'asfalto con veicoli molto più grandi. «Dobbiamo condividere la strada con gli automobilisti», ha affermato, ricordando che auto e camion hanno angoli ciechi e una massa nettamente superiore.\n* Responsabilità del motociclista: essere un \"motard\" comporta il dovere di guidare in modo difensivo e di essere iper-vigili. I motociclisti devono assumersi la responsabilità ultima della propria sicurezza anticipando gli errori degli altri conducenti.\n* Resilienza della comunità: per chi ha subito incidenti, Ilyas è l'esempio vivente che la vita continua, e la comunità motociclistica rappresenta un solido sistema di supporto per aiutare i motociclisti a guarire e ritrovare la propria spinta.",
            "Consigli fondamentali per i nuovi motociclisti",
            "Alla domanda su quali consigli darebbe alla nuova generazione di motociclisti, Ilyas ha offerto una saggezza pratica e conquistata sul campo:\n1. Non superare mai i propri limiti\nI nuovi motociclisti spesso cercano di stare al passo con gruppi più esperti o di spingere la moto al limite troppo presto. Ilyas consiglia di restare nella propria zona di comfort e di ignorare l'ego.\n2. Procedere passo dopo passo\nAcquisire vera esperienza richiede tempo. Incoraggia i principianti a iniziare lentamente, a prendere confidenza su strade familiari e ad affrontare gradualmente viaggi più lunghi e complessi fuori dalle grandi città.\n3. Trattare la strada con cautela\nLa strada è imprevedibile. Tra camion veloci, condizioni meteo mutevoli e frenate improvvise, la vigilanza è la migliore protezione di un motociclista.",
            "Il viaggio di Ilyas da Parigi al Marocco testimonia che lo spirito di un vero motociclista non può essere spezzato. La sua storia è un profondo monito per l'intera comunità: custodite la passione, rispettate la macchina e, soprattutto, prendetevi cura gli uni degli altri sulla strada."
        ],
        "ar": [
            "اجتمع مجتمع الدراجات النارية المغربي مؤخرًا في حدث كبير كرّس للأخوة والسلامة الطرقية. ومن بين العديد من السائقين الشغوفين الحاضرين، برز رجل واحد جذب الحشود بقصته المؤثرة عن الصمود: إلياس، المعروف على نطاق واسع في مجتمع الدراجين باسم One Foot Rider.\nوبعد أن قطع الطريق كاملة من فرنسا للمشاركة في التجمع، خصّنا إلياس بمقابلة حصرية ليروي كيف تحوّل حادث غيّر مجرى حياته إلى رسالة للدعوة إلى القيادة المسؤولة.",
            "مسار تغيّر، لكنه لم يتوقف",
            "إلياس، دراج مغربي من مواليد وجدة، يعيش ويقود في فرنسا منذ سنوات. في عام 2023، وبينما كان يقود دراجته BMW GS، تعرض لحادث دراجة نارية خطير. كان الاصطدام مدمرًا وانتهى ببتر الجزء السفلي من ساقه.\nاليوم يقود إلياس بطرف اصطناعي. وفي حين تدفع إصابة بهذا الحجم كثيرين إلى هجر الدراجات النارية نهائيًا، رفض إلياس التخلي عن شغفه.",
            "«عندما يقع حدث كالحادث، لا أعتقد أن على الإنسان أن يستسلم ببساطة ويقول انتهى الأمر»، يقول إلياس. «عليك أن تواصل، وأن تشارك شغفك، وأن تمضي قدمًا.»",
            "وعندما سمع بالتجمع الجهوي في المغرب المكرّس للدراجات والسلامة الطرقية، أدرك أنه يجب أن يكون حاضرًا. انطلق من باريس يوم خميس، عابرًا فرنسا ثم قضى يومين يجوب إسبانيا قبل العبور إلى طنجة، مثبتًا أن القيود الجسدية لا يمكن أن تكبّل روحًا عازمة.",
            "مشاركة الطريق: نداء من أجل الاحترام المتبادل",
            "بالنسبة لإلياس، لم تكن المشاركة في الحدث لمجرد متعة القيادة؛ بل كانت لإيصال رسالة جوهرية إلى المجتمع. فهو يؤكد أنه إذا كانت الدراجة النارية شغفًا جميلًا، فإن الطريق المفتوح يتطلب تحولًا جماعيًا في العقلية.\n* التعايش مع السيارات: يذكّر إلياس بأن الدراجين يتشاركون الأسفلت مع مركبات أضخم بكثير. يقول: «علينا أن نتقاسم الطريق مع سائقي السيارات»، مذكّرًا بأن للسيارات والشاحنات زوايا عمياء وكتلة أكبر بكثير.\n* مسؤولية الدراج: أن تكون «دراجًا» يعني واجب القيادة الدفاعية واليقظة القصوى. على الدراجين تحمّل المسؤولية الكاملة عن سلامتهم عبر توقع أخطاء السائقين الآخرين.\n* صمود المجتمع: لمن عانوا من الحوادث، يقف إلياس مثالًا حيًا على أن الحياة تستمر، وأن مجتمع الدراجين يشكل شبكة دعم متينة تساعد المصابين على التعافي واستعادة اندفاعهم.",
            "نصائح جوهرية للدراجين الجدد",
            "وعندما سُئل عن النصائح التي يقدمها للجيل الجديد من سائقي الدراجات النارية، قدّم إلياس حكمة عملية اكتسبها بمشقّة:\n1. لا تتجاوز حدودك أبدًا\nكثيرًا ما يحاول الدراجون الجدد مجاراة مجموعات أكثر خبرة أو دفع دراجاتهم إلى أقصى الحدود بسرعة. ينصح إلياس بالبقاء ضمن منطقة الراحة وتجاهل الغرور.\n2. تقدّم خطوة بخطوة\nاكتساب الخبرة الحقيقية يستغرق وقتًا. وهو يشجع المبتدئين على البدء بهدوء، وبناء الثقة على طرق مألوفة، ثم خوض رحلات أطول وأكثر تعقيدًا خارج المدن الكبرى تدريجيًا.\n3. تعامل مع الطريق بحذر\nالطريق لا يمكن التنبؤ به. بين الشاحنات المسرعة وتقلبات الطقس والتوقفات المفاجئة، تبقى اليقظة أفضل عتاد واقٍ للدراج.",
            "رحلة إلياس من باريس إلى المغرب شهادة على أن روح الدراج الحقيقي لا تُكسر. وقصته تذكير عميق لمجتمع الدراجين بأسره: اعتزّوا بالشغف، واحترموا الآلة، وقبل كل شيء، اعتنوا ببعضكم البعض على الطريق."
        ]
    },
    "extraImages": [
        newsMore34
    ]
},
{
    "id": "cyclone-at-be-careful-el-jadida-balancing-the-passion-for-adventure-with-safety-first",
    "title": {
        "fr": "Cyclone au « Be Careful » d'El Jadida : concilier la passion de l'aventure et la sécurité avant tout",
        "en": "Cyclone at “Be Careful” El Jadida: Balancing the Passion for Adventure with Safety First",
        "es": "Cyclone en el «Be Careful» de El Jadida: equilibrar la pasión por la aventura con la seguridad ante todo",
        "it": "Cyclone al “Be Careful” di El Jadida: bilanciare la passione per l'avventura con la sicurezza al primo posto",
        "ar": "سيكلون في فعالية «Be Careful» بالجديدة: موازنة شغف المغامرة مع أولوية السلامة"
    },
    "excerpt": {
        "fr": "El Jadida, Maroc — L'ambiance de l'événement « Be Careful », organisé par l'association All Riding Family, était empreinte d'esprit communautaire et d'un amour partagé de la route. Parmi les stands animés, celui de Cyclone a attiré une foule considérable, exposant un alignement impressionnant de machines qui a immédiatement capté l'attention des motards marocains.",
        "en": "El Jadida, Morocco — The atmosphere at the \"Be Careful\" event, organized by the All Riding Family association, was charged with community spirit and a shared love for the open road. Among the vibrant exhibits, the Cyclone stand drew substantial crowds, showcasing a striking alignment of machines that immediately caught the attention of Moroccan riders.",
        "es": "El Jadida, Marruecos — El ambiente del evento «Be Careful», organizado por la asociación All Riding Family, estaba cargado de espíritu comunitario y de un amor compartido por la carretera. Entre los animados expositores, el stand de Cyclone atrajo a numerosas multitudes, exhibiendo una impresionante alineación de máquinas que captó de inmediato la atención de los motociclistas marroquíes.",
        "it": "El Jadida, Marocco — L'atmosfera all'evento “Be Careful”, organizzato dall'associazione All Riding Family, era carica di spirito comunitario e di un amore condiviso per la strada. Tra gli stand più vivaci, quello di Cyclone ha attirato folle numerose, esponendo una schiera impressionante di moto che ha subito catturato l'attenzione dei motociclisti marocchini.",
        "ar": "الجديدة، المغرب — كانت أجواء فعالية «Be Careful»، التي نظمتها جمعية All Riding Family، مفعمة بروح المجتمع وحب مشترك للطريق المفتوح. ومن بين الأجنحة النابضة بالحياة، جذب جناح سيكلون حشودًا كبيرة، عارضًا صفًا لافتًا من الدراجات خطف فورًا أنظار الدراجين المغاربة."
    },
    "image": newsMore35,
    "category": "New Bikes",
    "readTime": "2 min",
    "body": {
        "fr": [
            "El Jadida, Maroc — L'ambiance de l'événement « Be Careful », organisé par l'association All Riding Family, était empreinte d'esprit communautaire et d'un amour partagé de la route. Parmi les stands animés, celui de Cyclone a attiré une foule considérable, exposant un alignement impressionnant de machines qui a immédiatement capté l'attention des motards marocains.",
            "L'un des moments forts de l'événement a été un échange passionnant avec M. Badr Lachgar, représentant de la marque, qui a partagé la vision stratégique derrière leur dernière gamme et les histoires humaines qui guident leur ingénierie.",
            "Élargir les horizons : la gamme aventure de Cyclone",
            "Cyclone est arrivé à El Jadida avec une mission claire : servir un paysage motocycliste marocain en pleine expansion, en misant fortement sur son segment spécialisé Trail et Aventure.",
            "La marque a présenté quatre modèles distincts, taillés sur mesure pour les besoins de la communauté locale :\n* Les versions 125cc et 250cc : des machines accessibles et agiles, parfaites pour les terrains mixtes ou pour initier les nouveaux motards au monde de l'aventure.\n* La Rx4 Trail 400cc : une option milieu de gamme équilibrée, alliant utilité quotidienne et robustesse.\n* La Rx6 650cc : une routière robuste, conçue pour les longues distances et les terrains exigeants.",
            "« Nous sommes entrés sur le marché marocain en misant fortement sur notre gamme trail Aventure », a confié M. Lachgar. « Ces quatre modèles ne sont qu'un début. D'autres segments variés arrivent pour répondre aux besoins de tous les types de motards. »",
            "La sécurité n'est pas une option : intégrée dès la conception",
            "Pour Cyclone, participer à un événement explicitement nommé « Be Careful » s'accorde parfaitement avec une philosophie fondamentale : la sécurité n'est pas un slogan publicitaire, c'est une norme de conception essentielle. Pour la marque, la cylindrée et les performances techniques restent secondaires face à ce qui compte vraiment : que chaque motard rentre sain et sauf auprès de sa famille.",
            "Qualité des matériaux et adhérence",
            "La première défense sur la route reste l'intégrité structurelle et l'adhérence. Cyclone accorde une importance capitale à la qualité de fabrication du châssis et au choix de pneus haut de gamme. Cette configuration garantit une stabilité optimale et prévient les glissades, même lors de changements météo soudains ou sur chaussée mouillée.",
            "Technologie et vigilance",
            "Au-delà des composants physiques, la marque intègre la technologie comme un partenaire silencieux du motard. L'objectif ultime est d'offrir un véhicule fiable qui permet au conducteur de s'immerger pleinement dans le plaisir du voyage, sans jamais douter de la fiabilité de sa machine.",
            "« Avant tout, c'est une question de qualité de fabrication », a expliqué M. Lachgar. « De la construction méticuleuse au choix de pneus à haute adhérence qui évitent les glissades par temps humide, notre objectif est de livrer une machine fiable. Nous voulons que chaque motard profite de cette expérience unique de liberté qu'offre la moto, tout en préservant strictement sa santé, sa sécurité et la tranquillité d'esprit de sa famille. »",
            "Une communauté unie par la responsabilité",
            "L'événement « Be Careful » rappelle avec force qu'à mesure que la culture moto se développe au Maroc, la sensibilisation doit progresser au même rythme. Par une ingénierie à visage humain et un engagement communautaire proactif, Cyclone démontre que le motard marocain moderne n'a pas à choisir entre la passion de l'exploration et une stricte responsabilité sur la route."
        ],
        "en": [
            "El Jadida, Morocco — The atmosphere at the \"Be Careful\" event, organized by the All Riding Family association, was charged with community spirit and a shared love for the open road. Among the vibrant exhibits, the Cyclone stand drew substantial crowds, showcasing a striking alignment of machines that immediately caught the attention of Moroccan riders.",
            "A key highlight of the event was an insightful conversation with Mr. Badr Lachgar, the brand's representative, who shared the strategic vision behind their latest lineup and the human stories guiding their engineering.",
            "Expanding Horizons: The Cyclone Adventure Gamut",
            "Cyclone arrived in El Jadida with a clear mission to serve the rapidly expanding Moroccan riding landscape, choosing to focus heavily on their specialized Trail and Adventure segment.",
            "The brand showcased four distinct models tailored directly to the needs of the local community:\n* The 125cc & 250cc variants: Accessible, nimble machines perfect for navigating mixed terrain or introducing new riders to the world of adventure.\n* The Rx4 Trail 400cc: A balanced mid-range option offering a blend of daily utility and rugged capability.\n* The Rx6 650cc: A robust, long-distance touring option engineered to handle demanding terrain.",
            "\"We entered the Moroccan market focusing heavily on our Adventure trail lineup,\" Mr. Lachgar shared. \"These four models are just the beginning. We have other diverse segments on the way to meet the needs of all kinds of riders.\"",
            "Safety is Not an Extra: Built into the Engineering",
            "For Cyclone, participating in an event explicitly named \"Be Careful\" aligns perfectly with a core philosophy: safety isn’t just an advertising slogan, it is a fundamental design standard. The brand views engine displacement and technical performance as secondary to what truly matters—ensuring every rider makes it home safely to their family.",
            "Material Quality and Grip",
            "A primary defense on the road is structural integrity and road adhesion. Cyclone places an immense premium on the build quality of the chassis and the high-grade selection of tires. This configuration ensures optimal stability, preventing unwanted slippage even during sudden weather changes or slick, rainy conditions.",
            "Technology and Awareness",
            "Beyond physical components, the brand integrates technology as a silent partner for the rider. The ultimate goal is to provide a reliable vehicle that allows the driver to fully immerse themselves in the joy of the journey without questioning the machine's reliability underneath them.",
            "\"First and foremost, it’s about build quality,\" Mr. Lachgar explained. \"From the meticulous construction to the selection of high-traction tires that prevent slipping in wet weather, our goal is to deliver a reliable machine. We want every rider to enjoy the unique experience of freedom a motorcycle brings, while strictly preserving their health, safety, and the peace of mind of their families.\"",
            "A Community United by Responsibility",
            "The \"Be Careful\" event serves as a vital reminder that as motorcycle culture grows across Morocco, awareness must scale alongside it. Through humanized engineering and proactive community engagement, Cyclone is demonstrating that the modern Moroccan rider doesn't have to choose between a passion for exploration and strict road responsibility."
        ],
        "es": [
            "El Jadida, Marruecos — El ambiente del evento «Be Careful», organizado por la asociación All Riding Family, estaba cargado de espíritu comunitario y de un amor compartido por la carretera. Entre los animados expositores, el stand de Cyclone atrajo a numerosas multitudes, exhibiendo una impresionante alineación de máquinas que captó de inmediato la atención de los motociclistas marroquíes.",
            "Uno de los momentos destacados del evento fue una interesante conversación con el Sr. Badr Lachgar, representante de la marca, quien compartió la visión estratégica detrás de su última gama y las historias humanas que guían su ingeniería.",
            "Ampliando horizontes: la gama de aventura de Cyclone",
            "Cyclone llegó a El Jadida con una misión clara: servir al panorama motociclista marroquí en rápida expansión, apostando fuertemente por su segmento especializado Trail y Aventura.",
            "La marca presentó cuatro modelos distintos adaptados directamente a las necesidades de la comunidad local:\n* Las variantes de 125cc y 250cc: máquinas accesibles y ágiles, perfectas para terrenos mixtos o para introducir a nuevos motociclistas en el mundo de la aventura.\n* La Rx4 Trail 400cc: una opción media equilibrada que combina utilidad diaria y capacidad todoterreno.\n* La Rx6 650cc: una opción de turismo robusta y de larga distancia, diseñada para terrenos exigentes.",
            "«Entramos en el mercado marroquí apostando fuertemente por nuestra gama trail de Aventura», compartió el Sr. Lachgar. «Estos cuatro modelos son solo el comienzo. Tenemos otros segmentos diversos en camino para satisfacer las necesidades de todo tipo de motociclistas.»",
            "La seguridad no es un extra: integrada en la ingeniería",
            "Para Cyclone, participar en un evento llamado explícitamente «Be Careful» encaja perfectamente con una filosofía central: la seguridad no es un eslogan publicitario, es un estándar fundamental de diseño. La marca considera la cilindrada y el rendimiento técnico secundarios frente a lo que realmente importa: que cada motociclista regrese sano y salvo a casa con su familia.",
            "Calidad de materiales y agarre",
            "La primera defensa en la carretera es la integridad estructural y la adherencia. Cyclone otorga una enorme importancia a la calidad de construcción del chasis y a la selección de neumáticos de alta gama. Esta configuración garantiza una estabilidad óptima, evitando deslizamientos incluso ante cambios repentinos del clima o condiciones de lluvia.",
            "Tecnología y conciencia",
            "Más allá de los componentes físicos, la marca integra la tecnología como un socio silencioso del motociclista. El objetivo final es ofrecer un vehículo fiable que permita al conductor sumergirse plenamente en el placer del viaje sin cuestionar la fiabilidad de la máquina.",
            "«Ante todo, se trata de calidad de construcción», explicó el Sr. Lachgar. «Desde la construcción meticulosa hasta la selección de neumáticos de alta tracción que evitan deslizamientos con clima húmedo, nuestro objetivo es entregar una máquina fiable. Queremos que cada motociclista disfrute de la experiencia única de libertad que brinda una moto, preservando estrictamente su salud, su seguridad y la tranquilidad de sus familias.»",
            "Una comunidad unida por la responsabilidad",
            "El evento «Be Careful» es un recordatorio vital de que, a medida que la cultura motociclista crece en Marruecos, la concienciación debe crecer con ella. A través de una ingeniería humanizada y un compromiso comunitario proactivo, Cyclone demuestra que el motociclista marroquí moderno no tiene que elegir entre la pasión por la exploración y una estricta responsabilidad vial."
        ],
        "it": [
            "El Jadida, Marocco — L'atmosfera all'evento “Be Careful”, organizzato dall'associazione All Riding Family, era carica di spirito comunitario e di un amore condiviso per la strada. Tra gli stand più vivaci, quello di Cyclone ha attirato folle numerose, esponendo una schiera impressionante di moto che ha subito catturato l'attenzione dei motociclisti marocchini.",
            "Uno dei momenti clou dell'evento è stata un'interessante conversazione con il Sig. Badr Lachgar, rappresentante del marchio, che ha condiviso la visione strategica dietro l'ultima gamma e le storie umane che guidano la loro ingegneria.",
            "Ampliare gli orizzonti: la gamma avventura di Cyclone",
            "Cyclone è arrivata a El Jadida con una missione chiara: servire il panorama motociclistico marocchino in rapida espansione, puntando con decisione sul segmento specializzato Trail e Adventure.",
            "Il marchio ha presentato quattro modelli distinti, pensati per le esigenze della comunità locale:\n* Le varianti 125cc e 250cc: moto accessibili e agili, perfette per i terreni misti o per avvicinare i nuovi motociclisti al mondo dell'avventura.\n* La Rx4 Trail 400cc: un'opzione di media gamma equilibrata, che unisce utilità quotidiana e capacità off-road.\n* La Rx6 650cc: una tourer robusta e a lunga percorrenza, progettata per i terreni più impegnativi.",
            "«Siamo entrati nel mercato marocchino puntando con forza sulla nostra gamma trail Adventure», ha raccontato il Sig. Lachgar. «Questi quattro modelli sono solo l'inizio. Abbiamo in arrivo altri segmenti diversificati per soddisfare le esigenze di ogni tipo di motociclista.»",
            "La sicurezza non è un optional: integrata nell'ingegneria",
            "Per Cyclone, partecipare a un evento chiamato esplicitamente “Be Careful” si allinea perfettamente con una filosofia fondamentale: la sicurezza non è uno slogan pubblicitario, è uno standard di progettazione essenziale. Il marchio considera cilindrata e prestazioni tecniche secondarie rispetto a ciò che conta davvero: assicurare che ogni motociclista torni a casa sano e salvo dalla propria famiglia.",
            "Qualità dei materiali e aderenza",
            "La prima difesa sulla strada è l'integrità strutturale e l'aderenza. Cyclone attribuisce un'enorme importanza alla qualità costruttiva del telaio e alla selezione di pneumatici di alta qualità. Questa configurazione garantisce una stabilità ottimale, prevenendo slittamenti indesiderati anche in caso di improvvisi cambiamenti meteo o di fondo bagnato.",
            "Tecnologia e consapevolezza",
            "Oltre ai componenti fisici, il marchio integra la tecnologia come partner silenzioso del motociclista. L'obiettivo finale è offrire un veicolo affidabile che permetta al conducente di immergersi completamente nella gioia del viaggio senza dubitare dell'affidabilità della propria macchina.",
            "«Prima di tutto, è una questione di qualità costruttiva», ha spiegato il Sig. Lachgar. «Dalla costruzione meticolosa alla selezione di pneumatici ad alta aderenza che prevengono gli slittamenti sul bagnato, il nostro obiettivo è consegnare una moto affidabile. Vogliamo che ogni motociclista goda dell'esperienza unica di libertà che una moto regala, preservando rigorosamente la salute, la sicurezza e la serenità delle famiglie.»",
            "Una comunità unita dalla responsabilità",
            "L'evento “Be Careful” è un promemoria fondamentale: man mano che la cultura motociclistica cresce in Marocco, la consapevolezza deve crescere di pari passo. Attraverso un'ingegneria a misura d'uomo e un impegno proattivo verso la comunità, Cyclone dimostra che il motociclista marocchino moderno non deve scegliere tra la passione per l'esplorazione e una rigorosa responsabilità sulla strada."
        ],
        "ar": [
            "الجديدة، المغرب — كانت أجواء فعالية «Be Careful»، التي نظمتها جمعية All Riding Family، مفعمة بروح المجتمع وحب مشترك للطريق المفتوح. ومن بين الأجنحة النابضة بالحياة، جذب جناح سيكلون حشودًا كبيرة، عارضًا صفًا لافتًا من الدراجات خطف فورًا أنظار الدراجين المغاربة.",
            "كان من أبرز محطات الحدث حوار ثري مع السيد بدر لشكر، ممثل العلامة، الذي شارك الرؤية الاستراتيجية وراء أحدث تشكيلاتها والقصص الإنسانية التي توجه هندستها.",
            "توسيع الآفاق: تشكيلة المغامرة من سيكلون",
            "وصلت سيكلون إلى الجديدة بمهمة واضحة: خدمة مشهد الدراجات المغربي سريع التوسع، مع تركيز قوي على فئتها المتخصصة ترايل والمغامرة.",
            "عرضت العلامة أربعة طرازات متمايزة مصممة مباشرة لاحتياجات المجتمع المحلي:\n* نسختا 125 و250 سي سي: دراجات سهلة ورشيقة، مثالية للتضاريس المختلطة أو لإدخال الدراجين الجدد إلى عالم المغامرة.\n* Rx4 Trail 400cc: خيار متوسط متوازن يمزج بين الاستخدام اليومي والقدرة على التحمل.\n* Rx6 650cc: دراجة سفر متينة للمسافات الطويلة، صُممت لمواجهة التضاريس الصعبة.",
            "«دخلنا السوق المغربية بتركيز قوي على تشكيلة المغامرة ترايل»، قال السيد لشكر. «هذه الطرازات الأربعة ليست سوى البداية. لدينا فئات متنوعة أخرى في الطريق لتلبية احتياجات جميع أنواع الدراجين.»",
            "السلامة ليست إضافة: مدمجة في صميم الهندسة",
            "بالنسبة لسيكلون، فإن المشاركة في حدث يحمل صراحة اسم «Be Careful» تنسجم تمامًا مع فلسفة جوهرية: السلامة ليست شعارًا إعلانيًا، بل معيار تصميم أساسي. وترى العلامة أن سعة المحرك والأداء التقني أمران ثانويان أمام ما يهم حقًا: أن يعود كل دراج سالمًا إلى أسرته.",
            "جودة المواد والتماسك",
            "خط الدفاع الأول على الطريق هو سلامة البنية والتصاق العجلات. تولي سيكلون أهمية قصوى لجودة تصنيع الهيكل ولاختيار إطارات عالية الجودة. يضمن هذا التكوين ثباتًا مثاليًا ويمنع الانزلاقات غير المرغوبة حتى مع تقلبات الطقس المفاجئة أو الطرق المبللة.",
            "التقنية والوعي",
            "وإلى جانب المكونات المادية، تدمج العلامة التقنية كشريك صامت للدراج. الهدف الأسمى هو توفير مركبة موثوقة تتيح للسائق الانغماس الكامل في متعة الرحلة دون التشكيك في موثوقية آلته.",
            "«أولًا وقبل كل شيء، الأمر يتعلق بجودة التصنيع»، أوضح السيد لشكر. «من البناء الدقيق إلى اختيار إطارات عالية التماسك تمنع الانزلاق في الأجواء الرطبة، هدفنا تقديم دراجة موثوقة. نريد لكل دراج أن يستمتع بتجربة الحرية الفريدة التي تمنحها الدراجة النارية، مع الحفاظ الصارم على صحته وسلامته وراحة بال أسرته.»",
            "مجتمع توحده المسؤولية",
            "تشكل فعالية «Be Careful» تذكيرًا حيويًا بأنه مع نمو ثقافة الدراجات النارية في المغرب، يجب أن يتنامى الوعي بالوتيرة نفسها. فمن خلال هندسة ذات بعد إنساني وانخراط مجتمعي استباقي، تثبت سيكلون أن الدراج المغربي المعاصر ليس مضطرًا للاختيار بين شغف الاستكشاف والالتزام الصارم بمسؤولية الطريق."
        ]
    },
    "extraImages": [
        newsMore36,
        newsMore37,
        newsMore38
    ]
},
{
    "id": "royal-enfield-in-morocco-a-classic-legend-reborn-with-modern-flair",
    "title": {
        "fr": "Royal Enfield au Maroc : une légende classique renaît avec une touche moderne",
        "en": "Royal Enfield in Morocco: A Classic Legend Reborn with Modern Flair",
        "es": "Royal Enfield en Marruecos: una leyenda clásica renace con un toque moderno",
        "it": "Royal Enfield in Marocco: una leggenda classica rinasce con un tocco moderno",
        "ar": "رويال إنفيلد في المغرب: أسطورة كلاسيكية تولد من جديد بلمسة عصرية"
    },
    "excerpt": {
        "fr": "La scène moto marocaine connaît un essor spectaculaire et, avec elle, les motards recherchent de plus en plus le mélange parfait d'héritage, de puissance brute et de fiabilité moderne. Lors du récent rassemblement moto organisé par l'association All Riding Family, nous avons rencontré Mohamed, représentant commercial de Royal Enfield Maroc. Dans une interview exclusive, il nous a présenté la dernière gamme de la marque qui arrive sur les routes marocaines et sa stratégie pour répondre aux attentes croissantes des motards locaux.",
        "en": "The Moroccan biking scene is experiencing a massive boom, and with it, riders are increasingly seeking the perfect blend of heritage, raw power, and modern reliability. During the recent motorcycle gathering organized by the All Riding Family Association, we caught up with Mohamed, the commercial representative for Royal Enfield Morocco. In an exclusive interview, he walked us through the brand's latest lineup hitting Moroccan roads and their strategy to meet the evolving demands of local \"Motards.\"",
        "es": "La escena motociclista marroquí vive un auge espectacular y, con ella, los motociclistas buscan cada vez más la combinación perfecta de herencia, potencia bruta y fiabilidad moderna. Durante el reciente encuentro motociclista organizado por la asociación All Riding Family, conversamos con Mohamed, representante comercial de Royal Enfield Marruecos. En una entrevista exclusiva, nos presentó la última gama de la marca que llega a las carreteras marroquíes y su estrategia para satisfacer las demandas cambiantes de los motociclistas locales.",
        "it": "La scena motociclistica marocchina sta vivendo un boom straordinario e, con essa, i motociclisti cercano sempre più il perfetto equilibrio tra heritage, potenza pura e affidabilità moderna. Durante il recente raduno motociclistico organizzato dall'associazione All Riding Family, abbiamo incontrato Mohamed, rappresentante commerciale di Royal Enfield Marocco. In un'intervista esclusiva, ci ha illustrato l'ultima gamma del marchio in arrivo sulle strade marocchine e la strategia per rispondere alle esigenze in evoluzione dei motociclisti locali.",
        "ar": "يشهد مشهد الدراجات النارية المغربي ازدهارًا هائلًا، ومعه يبحث الدراجون أكثر فأكثر عن المزيج الأمثل من الإرث والقوة الخام والموثوقية العصرية. خلال التجمع الأخير الذي نظمته جمعية All Riding Family، التقينا محمد، الممثل التجاري لرويال إنفيلد المغرب. وفي مقابلة حصرية، اصطحبنا في جولة عبر أحدث تشكيلات العلامة القادمة إلى الطرق المغربية واستراتيجيتها لتلبية التطلعات المتنامية للدراجين المحليين."
    },
    "image": newsMore39,
    "category": "New Bikes",
    "readTime": "2 min",
    "body": {
        "fr": [
            "La scène moto marocaine connaît un essor spectaculaire et, avec elle, les motards recherchent de plus en plus le mélange parfait d'héritage, de puissance brute et de fiabilité moderne. Lors du récent rassemblement moto organisé par l'association All Riding Family, nous avons rencontré Mohamed, représentant commercial de Royal Enfield Maroc. Dans une interview exclusive, il nous a présenté la dernière gamme de la marque qui arrive sur les routes marocaines et sa stratégie pour répondre aux attentes croissantes des motards locaux.",
            "Une gamme variée, conçue pour chaque motard",
            "Royal Enfield s'est taillé une place unique dans le monde et au Maroc en préservant une esthétique vintage tout en embarquant des performances modernes. Lors de l'événement, Mohamed a présenté les modèles phares de la marque qui font actuellement sensation sur le marché marocain :",
            "<ul><li>Le segment Aventure et Off-Road : mené par la Himalayan, saluée dans le monde entier, et la toute nouvelle Guerrilla 450, ces motos sont conçues pour les grands voyageurs et les amateurs de pistes désireux d'explorer les terrains accidentés du Maroc.</li><li>Les Cruisers et Scramblers de caractère : avec la robuste Bear 650 et la Super Meteor 650, reine des autoroutes — un bicylindre pensé pour un confort maximal sur les longues lignes droites.</li><li>Les citadines du quotidien : la gamme 350cc, très maniable, emmenée par l'agile Hunter 350, qui allie sans effort légèreté et allure rétro-moderne pour les trajets urbains.</li></ul>",
            "Technologie et sécurité : une approche sans compromis",
            "S'adressant à la communauté, Mohamed a souligné que réconcilier style classique et technologies de sécurité modernes est au cœur même de la philosophie d'ingénierie actuelle de Royal Enfield :",
            "« Chaque moto de la gamme Royal Enfield — qu'il s'agisse d'une 350cc, d'une 450cc ou des bicylindres 650cc — est équipée de série d'un ABS (système antiblocage des roues) avancé développé par Bosch. Cela garantit une traction maximale et un freinage irréprochable dans des conditions de route imprévisibles. »",
            "Pour les puristes du tout-terrain qui veulent glisser sur le gravier ou le sable, Mohamed a mis en avant une caractéristique technique essentielle de la Himalayan : elle est équipée d'un ABS déconnectable. Les motards peuvent ainsi désactiver l'ABS sur la roue arrière, pour un contrôle manuel total et une meilleure maîtrise sur les pistes.",
            "Cultiver une culture moto « sécurité d'abord »",
            "La présence de Royal Enfield au rassemblement de l'association All Riding Family ne se limitait pas à exhiber du chrome étincelant et des moteurs rugissants ; elle était largement axée sur l'éducation des motards et la sécurité routière. Mohamed a fermement rappelé à la communauté qu'un équipement de protection adéquat (casque, blouson renforcé et gants), associé à un strict respect du code de la route, constitue les piliers absolus d'une pratique durable de la moto.",
            "Il a par ailleurs souligné que les événements régionaux organisés en dehors du siège de Casablanca — comme ceux qui réunissent les motards à El Jadida ou à Marrakech — offrent à la marque une occasion en or d'apporter à la communauté un support technique direct et des conseils d'experts."
        ],
        "en": [
            "The Moroccan biking scene is experiencing a massive boom, and with it, riders are increasingly seeking the perfect blend of heritage, raw power, and modern reliability. During the recent motorcycle gathering organized by the All Riding Family Association, we caught up with Mohamed, the commercial representative for Royal Enfield Morocco. In an exclusive interview, he walked us through the brand's latest lineup hitting Moroccan roads and their strategy to meet the evolving demands of local \"Motards.\"",
            "A Diverse Lineup Built for Every Rider",
            "Royal Enfield has carved out a unique niche globally and in Morocco by preserving vintage aesthetics while packing modern performance under the hood. During the event, Mohamed showcased the brand’s flagship models currently turning heads in the Moroccan market:",
            "<ul><li>The Adventure & Off-Road Segment: Led by the globally acclaimed Himalayan and the newly introduced Guerrilla 450, these bikes are engineered from the ground up for long-distance tourers and trail blazers looking to explore Morocco’s rugged terrain.</li><li>The Heavy-Hitting Cruisers & Scramblers: Featuring the rugged Bear 650 and the highway-loving Super Meteor 650—a twin-cylinder beast designed for maximum comfort on endless straights.</li><li>The Urban Daily Drivers: The highly maneuverable 350cc lineup, starring the nimble Hunter 350, which effortlessly blends lightweight handling with a distinct retro-modern look for city commuting.</li></ul>",
            "Technology & Safety: A Zero-Compromise Approach",
            "Speaking to the community, Mohamed emphasized that bridging the gap between classic styling and modern safety technology is at the very core of Royal Enfield's current engineering philosophy:",
            "\"Every single bike in the Royal Enfield lineup—whether it's a 350cc, 450cc, or the 650cc twin-cylinders—comes standard with an advanced ABS (Anti-lock Braking System) developed by Bosch. This ensures maximum traction and flawless stopping power under unpredictable road conditions.\"",
            "For off-road purists who want to slide through gravel or sand, Mohamed highlighted a crucial technical feature on the Himalayan: it comes equipped with Switchable ABS. This allows riders to deactivate the ABS on the rear wheel, delivering pure manual control and better handling over loose dirt trails.",
            "Cultivating a \"Safety-First\" Biking Culture",
            "Royal Enfield's presence at the All Riding Family Association meet wasn't just about showing off shiny chrome and roaring engines; it was heavily focused on rider education and road safety. Mohamed strongly reminded the community that proper protective gear (helmet, armored jacket, and gloves) paired with a strict respect for traffic laws are the absolute pillars of sustainable motorcycling.",
            "Furthermore, he noted that regional events outside of the main Casablanca headquarters—like those bringing riders together in El Jadida or Marrakech—provide a golden opportunity for the brand to deliver direct, face-to-face technical support and expert advice to the community."
        ],
        "es": [
            "La escena motociclista marroquí vive un auge espectacular y, con ella, los motociclistas buscan cada vez más la combinación perfecta de herencia, potencia bruta y fiabilidad moderna. Durante el reciente encuentro motociclista organizado por la asociación All Riding Family, conversamos con Mohamed, representante comercial de Royal Enfield Marruecos. En una entrevista exclusiva, nos presentó la última gama de la marca que llega a las carreteras marroquíes y su estrategia para satisfacer las demandas cambiantes de los motociclistas locales.",
            "Una gama diversa construida para cada motociclista",
            "Royal Enfield se ha labrado un nicho único en el mundo y en Marruecos preservando la estética vintage mientras incorpora prestaciones modernas. Durante el evento, Mohamed presentó los modelos insignia de la marca que actualmente causan sensación en el mercado marroquí:",
            "<ul><li>El segmento Aventura y Off-Road: liderado por la mundialmente aclamada Himalayan y la recién presentada Guerrilla 450, estas motos están diseñadas desde cero para viajeros de larga distancia y amantes de las pistas que desean explorar el terreno accidentado de Marruecos.</li><li>Las Cruisers y Scramblers contundentes: con la robusta Bear 650 y la Super Meteor 650, amante de las autopistas — una bestia bicilíndrica diseñada para el máximo confort en rectas interminables.</li><li>Las urbanas del día a día: la maniobrable gama 350cc, protagonizada por la ágil Hunter 350, que combina sin esfuerzo una conducción ligera con un distintivo look retro-moderno para los desplazamientos urbanos.</li></ul>",
            "Tecnología y seguridad: un enfoque sin concesiones",
            "Dirigiéndose a la comunidad, Mohamed subrayó que unir el estilo clásico con la tecnología de seguridad moderna está en el corazón de la filosofía de ingeniería actual de Royal Enfield:",
            "«Cada moto de la gama Royal Enfield —ya sea una 350cc, una 450cc o las bicilíndricas 650cc— viene de serie con un avanzado ABS (sistema antibloqueo de frenos) desarrollado por Bosch. Esto garantiza la máxima tracción y una frenada impecable en condiciones de carretera impredecibles.»",
            "Para los puristas del off-road que quieren derrapar sobre grava o arena, Mohamed destacó una característica técnica crucial de la Himalayan: está equipada con ABS desconectable. Esto permite desactivar el ABS en la rueda trasera, ofreciendo un control manual puro y un mejor manejo en pistas de tierra suelta.",
            "Cultivar una cultura motociclista de «seguridad primero»",
            "La presencia de Royal Enfield en el encuentro de la asociación All Riding Family no se limitó a exhibir cromo brillante y motores rugientes; se centró en gran medida en la educación del motociclista y la seguridad vial. Mohamed recordó con firmeza a la comunidad que el equipo de protección adecuado (casco, chaqueta con protecciones y guantes), junto con un estricto respeto de las normas de tráfico, son los pilares absolutos de un motociclismo sostenible.",
            "Además, señaló que los eventos regionales fuera de la sede principal de Casablanca —como los que reúnen a motociclistas en El Jadida o Marrakech— brindan a la marca una oportunidad de oro para ofrecer a la comunidad soporte técnico directo y asesoramiento experto cara a cara."
        ],
        "it": [
            "La scena motociclistica marocchina sta vivendo un boom straordinario e, con essa, i motociclisti cercano sempre più il perfetto equilibrio tra heritage, potenza pura e affidabilità moderna. Durante il recente raduno motociclistico organizzato dall'associazione All Riding Family, abbiamo incontrato Mohamed, rappresentante commerciale di Royal Enfield Marocco. In un'intervista esclusiva, ci ha illustrato l'ultima gamma del marchio in arrivo sulle strade marocchine e la strategia per rispondere alle esigenze in evoluzione dei motociclisti locali.",
            "Una gamma variegata costruita per ogni motociclista",
            "Royal Enfield si è ritagliata una nicchia unica nel mondo e in Marocco preservando l'estetica vintage e offrendo al tempo stesso prestazioni moderne. Durante l'evento, Mohamed ha presentato i modelli di punta del marchio che stanno attirando l'attenzione sul mercato marocchino:",
            "<ul><li>Il segmento Adventure e Off-Road: guidato dalla Himalayan, acclamata in tutto il mondo, e dalla nuova Guerrilla 450, moto progettate da zero per i viaggiatori di lunga distanza e gli amanti dei sentieri che vogliono esplorare i terreni accidentati del Marocco.</li><li>Le Cruiser e Scrambler di carattere: con la robusta Bear 650 e la Super Meteor 650, regina delle autostrade — una bicilindrica pensata per il massimo comfort sui lunghi rettilinei.</li><li>Le urbane di tutti i giorni: la maneggevole gamma 350cc, capitanata dall'agile Hunter 350, che unisce senza sforzo leggerezza di guida e un distintivo look retrò-moderno per gli spostamenti in città.</li></ul>",
            "Tecnologia e sicurezza: un approccio senza compromessi",
            "Rivolgendosi alla comunità, Mohamed ha sottolineato che coniugare lo stile classico con le moderne tecnologie di sicurezza è al centro della filosofia ingegneristica attuale di Royal Enfield:",
            "«Ogni moto della gamma Royal Enfield — che si tratti di una 350cc, di una 450cc o delle bicilindriche 650cc — è dotata di serie di un avanzato ABS (sistema di frenata antibloccaggio) sviluppato da Bosch. Questo garantisce la massima trazione e una frenata impeccabile in condizioni stradali imprevedibili.»",
            "Per i puristi dell'off-road che vogliono scivolare su ghiaia o sabbia, Mohamed ha evidenziato una caratteristica tecnica cruciale della Himalayan: è dotata di ABS disinseribile. Ciò consente ai motociclisti di disattivare l'ABS sulla ruota posteriore, offrendo un controllo manuale puro e una migliore guidabilità sui sentieri sterrati.",
            "Coltivare una cultura motociclistica «sicurezza prima di tutto»",
            "La presenza di Royal Enfield al raduno dell'associazione All Riding Family non si è limitata a mettere in mostra cromature scintillanti e motori ruggenti; era fortemente incentrata sull'educazione dei motociclisti e sulla sicurezza stradale. Mohamed ha ricordato con fermezza alla comunità che un equipaggiamento protettivo adeguato (casco, giacca con protezioni e guanti), unito al rigoroso rispetto del codice della strada, costituisce i pilastri assoluti di un motociclismo sostenibile.",
            "Ha inoltre osservato che gli eventi regionali al di fuori della sede principale di Casablanca — come quelli che riuniscono i motociclisti a El Jadida o Marrakech — offrono al marchio un'occasione d'oro per fornire alla comunità supporto tecnico diretto e consigli di esperti faccia a faccia."
        ],
        "ar": [
            "يشهد مشهد الدراجات النارية المغربي ازدهارًا هائلًا، ومعه يبحث الدراجون أكثر فأكثر عن المزيج الأمثل من الإرث والقوة الخام والموثوقية العصرية. خلال التجمع الأخير الذي نظمته جمعية All Riding Family، التقينا محمد، الممثل التجاري لرويال إنفيلد المغرب. وفي مقابلة حصرية، اصطحبنا في جولة عبر أحدث تشكيلات العلامة القادمة إلى الطرق المغربية واستراتيجيتها لتلبية التطلعات المتنامية للدراجين المحليين.",
            "تشكيلة متنوعة صُممت لكل دراج",
            "نحتت رويال إنفيلد مكانة فريدة عالميًا وفي المغرب عبر الحفاظ على الجمالية الكلاسيكية مع تقديم أداء عصري تحت الغطاء. وخلال الحدث، عرض محمد الطرازات الرائدة للعلامة التي تخطف الأنظار حاليًا في السوق المغربية:",
            "<ul><li>فئة المغامرة والطرق الوعرة: تقودها Himalayan المشهود لها عالميًا وGuerrilla 450 الجديدة كليًا، وهما دراجتان صُممتا من الألف إلى الياء للمسافرين الطويلين وعشاق المسالك الراغبين في استكشاف تضاريس المغرب الوعرة.</li><li>الكروزر والسكرامبلر القوية: تضم Bear 650 المتينة وSuper Meteor 650 عاشقة الطرق السريعة — بمحرك ثنائي الأسطوانات صُمم لأقصى درجات الراحة على المستقيمات اللامتناهية.</li><li>دراجات المدينة اليومية: تشكيلة 350 سي سي فائقة الرشاقة، وعلى رأسها Hunter 350 الخفيفة التي تمزج دون عناء بين سهولة القيادة وإطلالة رترو-عصرية مميزة للتنقل في المدينة.</li></ul>",
            "التقنية والسلامة: نهج بلا تنازلات",
            "وفي حديثه إلى المجتمع، شدّد محمد على أن سد الفجوة بين الطراز الكلاسيكي وتقنيات السلامة الحديثة يقع في صميم فلسفة الهندسة الحالية لرويال إنفيلد:",
            "«كل دراجة في تشكيلة رويال إنفيلد — سواء كانت 350 أو 450 سي سي أو ثنائيات الأسطوانات 650 سي سي — تأتي قياسيًا بنظام ABS متقدم (نظام منع انغلاق المكابح) طوّرته بوش. وهذا يضمن أقصى تماسك وقوة كبح لا تشوبها شائبة في ظروف الطرق غير المتوقعة.»",
            "ولعشاق الطرق الوعرة الراغبين في الانزلاق على الحصى أو الرمال، أبرز محمد ميزة تقنية جوهرية في Himalayan: فهي مجهزة بنظام ABS قابل للفصل، ما يتيح للدراجين تعطيل النظام على العجلة الخلفية للحصول على تحكم يدوي خالص وقيادة أفضل على المسالك الترابية.",
            "ترسيخ ثقافة دراجات تضع «السلامة أولًا»",
            "لم يقتصر حضور رويال إنفيلد في تجمع جمعية All Riding Family على استعراض الكروم اللامع والمحركات الهادرة؛ بل ركّز بقوة على توعية الدراجين والسلامة الطرقية. وذكّر محمد المجتمع بحزم بأن معدات الحماية المناسبة (الخوذة والسترة المدرعة والقفازات) مقرونة بالاحترام الصارم لقانون السير هي الركائز المطلقة لممارسة مستدامة للدراجات النارية.",
            "وأشار كذلك إلى أن الفعاليات الجهوية خارج المقر الرئيسي في الدار البيضاء — كتلك التي تجمع الدراجين في الجديدة أو مراكش — تمنح العلامة فرصة ذهبية لتقديم دعم تقني مباشر ونصائح خبراء وجهًا لوجه للمجتمع."
        ]
    },
    "extraImages": [
        newsMore40,
        newsMore41,
        newsMore42,
        newsMore43
    ]
},
{
    "id": "aprilia-and-marco-bezzecchi-beginning-to-look-unstoppable",
    "title": {
      "fr": "Aprilia et Marco Bezzecchi semblent inarrêtables",
      "en": "Aprilia and Marco Bezzecchi Beginning to Look Unstoppable",
      "es": "Aprilia y Marco Bezzecchi parecen imparables",
      "it": "Aprilia e Marco Bezzecchi sembrano inarrestabili",
      "ar": "أبريليا وماركو بيتسيكي يبدوان في طريقهما نحو التفوق المطلق"
    },
    "excerpt": {
      "fr": "Marco Bezzecchi d'Aprilia mène le championnat MotoGP après les quatre premières manches de 2026.",
      "en": "Aprilia’s Marco Bezzecchi is leading the MotoGP championship after the first four rounds of 2026.",
      "es": "Marco Bezzecchi de Aprilia lidera el campeonato de MotoGP tras las cuatro primeras rondas de 2026.",
      "it": "Marco Bezzecchi di Aprilia è in testa al campionato MotoGP dopo i primi quattro round del 2026.",
      "ar": "ماركو بيتسيكي، سائق أبريليا، يتصدر بطولة موتو جي بي بعد الجولات الأربع الأولى من موسم 2026."
    },
    "image": importNewsImgSorted0,
    "category": "Racing",
    "readTime": "2 min",
    "body": {
      "fr": [
        "Marco Bezzecchi d'Aprilia mène le championnat MotoGP après les quatre premières manches de 2026. C'est d'autant plus impressionnant que Bezzecchi affiche un bilan désastreux lors des courses Sprint du samedi.",
        "Bezzecchi n'a marqué que 6 points le samedi sur les 48 disponibles. Il a fait chou blanc lors de 3 des 4 courses Sprint disputées jusqu'à présent.",
        "S'il mène le championnat, c'est grâce à ses performances incroyables le dimanche lors des Grands Prix complets. Là, il a marqué 95 points sur les 100 possibles, avec 3 victoires et une deuxième place.",
        "L'usine italienne ne se repose pas sur ses lauriers et semble améliorer continuellement sa machine de MotoGP. L'Aprilia RS-GP 2026 semble être la machine à battre cette année."
      ],
      "en": [
        "Aprilia’s Marco Bezzecchi is leading the MotoGP championship after the first four rounds of 2026. This is despite a disastrous record by Bezzecchi in Saturday’s Sprint races.",
        "Bezzecchi has scored only 6 points on Saturdays out of an available 48. He has zero points in 3 of the 4 Sprint races so far.",
        "The reason Bezzecchi leads the championship is his incredible performance on Sundays during the full-length GP races. There, he has scored 95 points out of an available 100.",
        "The Italian factory is not resting on its laurels and seems to be continuously improving its MotoGP machine. The 2026 Aprilia RS-GP appears to be the bike to beat this year."
      ],
      "es": [
        "Marco Bezzecchi de Aprilia lidera el campeonato de MotoGP tras las cuatro primeras rondas de 2026. Esto es a pesar de un historial desastroso de Bezzecchi en las carreras Sprint del sábado.",
        "Bezzecchi solo ha sumado 6 puntos los sábados de los 48 disponibles. Tiene cero puntos en 3 de las 4 carreras Sprint hasta ahora.",
        "La razón por la que Bezzecchi lidera el campeonato es su increíble actuación los domingos durante las carreras completas de GP. Allí, ha sumado 95 puntos de 100 disponibles.",
        "La fábrica italiana no descansa en sus laureles y parece estar mejorando continuamente su máquina de MotoGP. La Aprilia RS-GP 2026 parece ser la moto a batir este año."
      ],
      "it": [
        "Marco Bezzecchi di Aprilia è in testa al campionato MotoGP dopo i primi quattro round del 2026. Questo nonostante un record disastroso di Bezzecchi nelle gare Sprint del sabato.",
        "Bezzecchi ha segnato solo 6 punti il sabato sui 48 disponibili. Ha zero punti in 3 delle 4 gare Sprint finora.",
        "Il motivo per cui Bezzecchi guida il campionato è la sua incredibile prestazione la domenica durante le gare GP complete. Lì, ha segnato 95 punti su 100 disponibili.",
        "La fabbrica italiana non riposa sugli allori e sembra migliorare continuamente la sua macchina MotoGP. L'Aprilia RS-GP 2026 sembra essere la moto da battere quest'anno."
      ],
      "ar": [
          "يتصدر ماركو بيتسيكي، سائق أبريليا، بطولة موتو جي بي بعد الجولات الأربع الأولى من موسم 2026. ويأتي ذلك رغم سجله المخيب في سباقات السبرينت يوم السبت.",
          "لم يحرز بيتسيكي سوى 6 نقاط أيام السبت من أصل 48 نقطة ممكنة، وخرج دون أي نقطة في 3 من أصل 4 سباقات سبرينت حتى الآن.",
          "السبب وراء تصدّره للبطولة هو أداؤه المذهل أيام الأحد في سباقات الجائزة الكبرى الكاملة، حيث حصد 95 نقطة من أصل 100 ممكنة.",
          "المصنع الإيطالي لا يكتفي بما حققه، إذ يبدو أنه يواصل تطوير دراجته باستمرار. وتبدو أبريليا RS-GP نسخة 2026 الدراجة التي يجب على الجميع التغلب عليها هذا العام."
      ]
    }
  },
{
    "id": "jerez-motogp-sprint-and-full-race-results",
    "title": {
      "fr": "Résultats du Sprint et du Grand Prix de Jerez MotoGP",
      "en": "Jerez MotoGP Sprint and Full Race Results",
      "es": "Resultados del Sprint y Gran Premio de Jerez MotoGP",
      "it": "Risultati Sprint e Gran Premio di Jerez MotoGP",
      "ar": "نتائج سباق السبرينت والسباق الرئيسي لجائزة خيريز الكبرى في موتو جي بي"
    },
    "excerpt": {
      "fr": "Le championnat MotoGP s'est rendu sur l'emblématique circuit de Jerez ce week-end.",
      "en": "The MotoGP championship visited the iconic Jerez circuit this weekend.",
      "es": "El campeonato de MotoGP visitó el icónico circuito de Jerez este fin de semana.",
      "it": "Il campionato MotoGP ha visitato l'iconico circuito di Jerez questo fine settimana.",
      "ar": "حطّت بطولة موتو جي بي الرحال في حلبة خيريز الأيقونية في نهاية هذا الأسبوع."
    },
    "image": importNewsImgSorted1,
    "category": "Racing",
    "readTime": "2 min",
    "body": {
      "fr": [
        "Le championnat MotoGP s'est rendu sur l'emblématique circuit de Jerez ce week-end, et les fans espagnols passionnés ont eu de quoi se réjouir avec une victoire pour chacun des frères Marquez.",
        "La course Sprint de samedi a été folle. Partis sur une piste sèche, les pilotes ont été contraints de passer aux pneus pluie à seulement quelques tours de la fin. Alex Marquez a su tirer son épingle du jeu dans ces conditions précaires pour remporter sa première victoire en Sprint.",
        "Le dimanche, lors de la course principale, c'est Marc Marquez qui a dominé. Après un départ prudent, il a remonté le peloton pour s'imposer devant Francesco Bagnaia dans un dernier tour mémorable."
      ],
      "en": [
        "The MotoGP championship visited the iconic Jerez circuit this weekend, and the rabid Spanish fans had plenty to cheer about as each of the Marquez brothers took a win.",
        "Saturday’s Sprint race was wild. Starting on a dry track, the riders were forced to switch to wet tires with just a few laps remaining. Alex Marquez managed to navigate the tricky conditions to take his first Sprint win.",
        "On Sunday, in the main race, it was Marc Marquez who dominated. After a cautious start, he carved through the field to win ahead of Francesco Bagnaia in a memorable final lap."
      ],
      "es": [
        "El campeonato de MotoGP visitó el icónico circuito de Jerez este fin de semana, y los apasionados fans españoles tuvieron mucho que celebrar ya que cada uno de los hermanos Márquez se llevó una victoria.",
        "La carrera Sprint del sábado fue salvaje. Comenzando en una pista seca, los pilotos se vieron obligados a cambiar a neumáticos de lluvia con solo unas pocas vueltas restantes. Álex Márquez logró navegar las difíciles condiciones para llevarse su primera victoria en Sprint.",
        "El domingo, en la carrera principal, fue Marc Márquez quien dominó. Después de un comienzo cauteloso, se abrió paso a través del campo para ganar por delante de Francesco Bagnaia en una vuelta final memorable."
      ],
      "it": [
        "Il campionato MotoGP ha visitato l'iconico circuito di Jerez questo fine settimana, e gli scatenati tifosi spagnoli hanno avuto molto da festeggiare dato che ciascuno dei fratelli Marquez ha ottenuto una vittoria.",
        "La gara Sprint di sabato è stata selvaggia. Partendo su pista asciutta, i piloti sono stati costretti a passare alle gomme da bagnato a pochi giri dalla fine. Alex Marquez è riuscito a gestire le difficili condizioni ottenendo la sua prima vittoria nella Sprint.",
        "Domenica, nella gara principale, è stato Marc Marquez a dominare. Dopo una partenza cauta, si è fatto strada nel gruppo vincendo davanti a Francesco Bagnaia in un memorabile ultimo giro."
      ],
      "ar": [
          "حطّت بطولة موتو جي بي الرحال في حلبة خيريز الأيقونية في نهاية هذا الأسبوع، وكان للجماهير الإسبانية المتحمسة الكثير للاحتفال به بعدما حقق كل من الأخوين ماركيز فوزًا.",
          "كان سباق السبرينت يوم السبت جنونيًا. فبعد الانطلاق على حلبة جافة، اضطر السائقون للتحول إلى إطارات المطر قبل لفات قليلة من النهاية. ونجح أليكس ماركيز في التعامل مع الظروف الصعبة ليحرز أول فوز له في السبرينت.",
          "وفي السباق الرئيسي يوم الأحد، كان التفوق لمارك ماركيز. فبعد انطلاقة حذرة، شقّ طريقه عبر الترتيب ليفوز متقدمًا على فرانشيسكو بانيايا في لفة أخيرة لا تُنسى."
      ]
    }
  },
{
    "id": "portuguesegp-second-place-for-bastianini-and-the-ducati-lenovo-team-at-portimao-a-crash-for-bagnaia-following-a-coming-together-in-the-final-stages",
    "title": {
      "fr": "GP du Portugal : Deuxième place pour Bastianini et chute pour Bagnaia",
      "en": "PortugueseGP Second place for Bastianini and the Ducati Lenovo Team",
      "es": "GP de Portugal: Segundo puesto para Bastianini y caída de Bagnaia",
      "it": "GP del Portogallo: Secondo posto per Bastianini e caduta per Bagnaia",
      "ar": "جائزة البرتغال الكبرى: المركز الثاني لباستيانيني وسقوط لبانيايا"
    },
    "excerpt": {
      "fr": "Enea Bastianini a décroché la deuxième place pour le Ducati Lenovo Team lors d'un GP du Portugal mouvementé.",
      "en": "Enea Bastianini secured second place for the Ducati Lenovo Team during an eventful Portuguese GP.",
      "es": "Enea Bastianini logró el segundo puesto para el Ducati Lenovo Team durante un accidentado GP de Portugal.",
      "it": "Enea Bastianini ha ottenuto il secondo posto per il Ducati Lenovo Team durante un movimentato GP del Portogallo.",
      "ar": "أحرز إينيا باستيانيني المركز الثاني لفريق دوكاتي لينوفو في جائزة البرتغال الكبرى الحافلة بالأحداث."
    },
    "image": importNewsImgSorted2,
    "category": "Racing",
    "readTime": "3 min",
    "body": {
      "fr": [
        "Enea Bastianini a décroché une solide deuxième place pour le Ducati Lenovo Team lors du Grand Prix du Portugal à Portimão. Cependant, la journée a été amère pour l'équipe après l'incident entre Pecco Bagnaia et Marc Marquez.",
        "Bastianini a montré un excellent rythme tout au long de la course, restant au contact du leader Jorge Martin mais ne parvenant pas à porter une attaque décisive dans les derniers tours.",
        "Pendant ce temps, Bagnaia luttait pour la cinquième place lorsqu'un contact avec Marquez les a envoyés tous les deux au tapis à deux tours de l'arrivée. Cet incident a été classé comme un fait de course par la direction de course."
      ],
      "en": [
        "Enea Bastianini secured a solid second place for the Ducati Lenovo Team at the Portuguese Grand Prix in Portimão. However, it was a bittersweet day for the team following the clash between Pecco Bagnaia and Marc Marquez.",
        "Bastianini showed excellent pace throughout the race, staying close to leader Jorge Martin but unable to make a move in the closing stages.",
        "Meanwhile, Bagnaia was fighting for fifth place when contact with Marquez sent both riders down with two laps to go. Race direction ruled it a racing incident."
      ],
      "es": [
        "Enea Bastianini consiguió un sólido segundo puesto para el Ducati Lenovo Team en el Gran Premio de Portugal en Portimão. Sin embargo, fue un día agridulce para el equipo tras el choque entre Pecco Bagnaia y Marc Márquez.",
        "Bastianini mostró un excelente ritmo durante toda la carrera, manteniéndose cerca del líder Jorge Martín pero incapaz de hacer un movimiento en las etapas finales.",
        "Mientras tanto, Bagnaia luchaba por el quinto puesto cuando el contacto con Márquez derribó a ambos pilotos a dos vueltas del final. La dirección de carrera lo dictaminó como un incidente de carrera."
      ],
      "it": [
        "Enea Bastianini ha ottenuto un solido secondo posto per il Ducati Lenovo Team al Gran Premio del Portogallo a Portimão. Tuttavia, è stata una giornata agrodolce per il team dopo lo scontro tra Pecco Bagnaia e Marc Marquez.",
        "Bastianini ha mostrato un ottimo passo per tutta la gara, rimanendo vicino al leader Jorge Martin ma incapace di fare una mossa nelle fasi finali.",
        "Nel frattempo, Bagnaia stava lottando per il quinto posto quando il contatto con Marquez ha fatto cadere entrambi i piloti a due giri dalla fine. La direzione gara lo ha giudicato un incidente di gara."
      ],
      "ar": [
          "أحرز إينيا باستيانيني مركزًا ثانيًا مستحقًا لفريق دوكاتي لينوفو في جائزة البرتغال الكبرى على حلبة بورتيماو. غير أن اليوم كان حلوًا ومرًّا للفريق بعد الحادث بين بيكو بانيايا ومارك ماركيز.",
          "أظهر باستيانيني وتيرة ممتازة طوال السباق، وبقي قريبًا من المتصدر خورخي مارتين لكنه لم يتمكن من شنّ هجوم حاسم في اللفات الأخيرة.",
          "في الأثناء، كان بانيايا يقاتل على المركز الخامس عندما أدى احتكاك مع ماركيز إلى سقوط السائقين معًا قبل لفتين من النهاية. واعتبرت إدارة السباق الواقعة حادث سباق عاديًا."
      ]
    }
  },
{
    "id": "brazil-motogp-sprint-and-full-race-results",
    "title": {
      "fr": "Résultats du Sprint et du Grand Prix du Brésil MotoGP",
      "en": "Brazil MotoGP Sprint and Full Race Results",
      "es": "Resultados del Sprint y Gran Premio de Brasil MotoGP",
      "it": "Risultati Sprint e Gran Premio del Brasile MotoGP",
      "ar": "نتائج سباق السبرينت والسباق الرئيسي لجائزة البرازيل الكبرى في موتو جي بي"
    },
    "excerpt": {
      "fr": "Le MotoGP est retourné au Brésil pour la première fois en deux décennies.",
      "en": "MotoGP returned to Brazil for the first time in two decades.",
      "es": "MotoGP regresó a Brasil por primera vez en dos décadas.",
      "it": "La MotoGP è tornata in Brasile per la prima volta in due decenni.",
      "ar": "عادت موتو جي بي إلى البرازيل لأول مرة منذ عقدين."
    },
    "image": importNewsImgSorted3,
    "category": "Racing",
    "readTime": "2 min",
    "body": {
      "fr": [
        "Le MotoGP a fait un retour triomphal au Brésil sur le nouveau circuit international de Rio. L'atmosphère était électrique alors que les fans locaux accueillaient les héros de la vitesse.",
        "Jorge Martin a dominé le week-end, remportant à la fois le Sprint du samedi et la course principale du dimanche. Sa maîtrise de la nouvelle piste a été exemplaire, ne laissant aucune chance à ses poursuivants.",
        "Fabio Quartararo a également réalisé une performance notable en montant sur le podium le dimanche, montrant que les améliorations apportées à sa Yamaha commencent à porter leurs fruits sur des circuits techniques."
      ],
      "en": [
        "MotoGP made a triumphant return to Brazil at the new Rio International Circuit. The atmosphere was electric as local fans welcomed the heroes of speed.",
        "Jorge Martin dominated the weekend, winning both Saturday's Sprint and Sunday's main race. His mastery of the new track was exemplary, leaving no chance for his pursuers.",
        "Fabio Quartararo also delivered a notable performance, finishing on the podium on Sunday, showing that the improvements to his Yamaha are starting to pay off."
      ],
      "es": [
        "MotoGP regresó triunfalmente a Brasil en el nuevo Circuito Internacional de Río. El ambiente era eléctrico mientras los fans locales daban la bienvenida a los héroes de la velocidad.",
        "Jorge Martín dominó el fin de semana, ganando tanto el Sprint del sábado como la carrera principal del domingo. Su dominio de la nueva pista fue ejemplar, no dejando ninguna oportunidad a sus perseguidores.",
        "Fabio Quartararo también realizó una actuación notable, terminando en el podio el domingo, demostrando que las mejoras en su Yamaha están empezando a dar sus frutos."
      ],
      "it": [
        "La MotoGP ha fatto un ritorno trionfale in Brasile al nuovo Rio International Circuit. L'atmosfera era elettrica mentre i fan locali accoglievano gli eroi della velocità.",
        "Jorge Martin ha dominato il fine settimana, vincendo sia la Sprint di sabato che la gara principale di domenica. La sua maestria sulla nuova pista è stata esemplare, non lasciando scampo ai suoi inseguitori.",
        "Fabio Quartararo ha anche fornito una prestazione notevole, finendo sul podio domenica, dimostrando che i miglioramenti alla sua Yamaha stanno iniziando a dare i loro frutti."
      ],
      "ar": [
          "عادت موتو جي بي بشكل مظفّر إلى البرازيل على حلبة ريو الدولية الجديدة، وسط أجواء كهربائية رحّبت فيها الجماهير المحلية بأبطال السرعة.",
          "هيمن خورخي مارتين على عطلة نهاية الأسبوع، بفوزه في سباق السبرينت يوم السبت والسباق الرئيسي يوم الأحد. وكان إتقانه للحلبة الجديدة مثاليًا، فلم يترك أي فرصة لمطارديه.",
          "قدّم فابيو كوارتارارو بدوره أداءً لافتًا بصعوده إلى منصة التتويج يوم الأحد، مؤكّدًا أن التحسينات على دراجته ياماها بدأت تؤتي ثمارها."
      ]
    }
  },
{
    "id": "ducati-redesigned-desertx-with-new-v-twin-and-lighter-weight",
    "title": {
      "fr": "Ducati DesertX redessinée : Nouveau V-twin et poids allégé",
      "en": "Ducati Redesigned DesertX With New V–twin and Lighter Weight",
      "es": "Ducati DesertX rediseñada: Nuevo V-twin y peso más ligero",
      "it": "Ducati DesertX riprogettata: Nuovo V-twin e peso più leggero",
      "ar": "دوكاتي تعيد تصميم DesertX بمحرك V2 جديد ووزن أخف"
    },
    "excerpt": {
      "fr": "Ducati présente la nouvelle DesertX 2026, plus légère et plus performante.",
      "en": "Ducati introduces the new 2026 DesertX, lighter and more capable.",
      "es": "Ducati presenta la nueva DesertX 2026, más ligera y capaz.",
      "it": "Ducati presenta la nuova DesertX 2026, più leggera e capace.",
      "ar": "دوكاتي تقدم DesertX 2026 الجديدة، الأخف وزنًا والأكثر قدرة."
    },
    "image": importNewsImgSorted4,
    "category": "New Bikes",
    "readTime": "3 min",
    "body": {
      "fr": [
        "Ducati a dévoilé la nouvelle génération de la DesertX pour 2026. L'objectif était clair : réduire le poids tout en augmentant l'agilité sans compromettre la robustesse.",
        "Le cœur de la machine est un tout nouveau moteur V2 de 890cc qui pèse 5 kg de moins que la version précédente. Ce moteur développe 115 chevaux avec une courbe de couple plus généreuse à bas régime, idéale pour le tout-terrain technique.",
        "Le cadre a également été revu, et l'utilisation de matériaux composites pour certains composants a permis de gagner encore 3 kg. Avec un poids à sec de 194 kg, la DesertX 2026 s'annonce comme une référence dans le segment des trails moyens."
      ],
      "en": [
        "Ducati has unveiled the next generation of the DesertX for 2026. The goal was clear: reduce weight and increase agility without compromising durability.",
        "At the heart of the machine is an all-new 890cc V2 engine that weighs 5 kg less than the previous version. It develops 115 horsepower with a torque curve optimized for technical off-road riding.",
        "The frame has also been revised, and the use of composite materials has saved another 3 kg. With a dry weight of 194 kg, the 2026 DesertX is set to be a benchmark in the middleweight adventure segment."
      ],
      "es": [
        "Ducati ha presentado la próxima generación de la DesertX para 2026. El objetivo estaba claro: reducir peso y aumentar la agilidad sin comprometer la durabilidad.",
        "En el corazón de la máquina se encuentra un motor V2 de 890 cc totalmente nuevo que pesa 5 kg menos que la versión anterior. Desarrolla 115 caballos de fuerza con una curva de par optimizada para la conducción técnica fuera de carretera.",
        "El chasis también ha sido revisado y el uso de materiales compuestos ha ahorrado otros 3 kg. Con un peso en seco de 194 kg, la DesertX 2026 está destinada a ser un referente en el segmento de aventura de peso medio."
      ],
      "it": [
        "Ducati ha svelato la prossima generazione della DesertX per il 2026. L'obiettivo era chiaro: ridurre il peso e aumentare l'agilità senza compromettere la durata.",
        "Al cuore della macchina c'è un nuovissimo motore V2 da 890 cc che pesa 5 kg in meno rispetto alla versione precedente. Sviluppa 115 cavalli con una curva di coppia ottimizzata per la guida tecnica fuoristrada.",
        "Anche il telaio è stato rivisto e l'uso di materiali compositi ha fatto risparmiare altri 3 kg. Con un peso a secco di 194 kg, la DesertX 2026 è destinata a essere un punto di riferimento nel segmento delle adventure di media cilindrata."
      ],
      "ar": [
          "كشفت دوكاتي عن الجيل الجديد من DesertX لعام 2026. كان الهدف واضحًا: تقليل الوزن وزيادة الرشاقة دون المساس بالمتانة.",
          "في قلب الدراجة محرك V2 جديد كليًا سعة 890 سي سي أخف بخمسة كيلوغرامات من النسخة السابقة، ويولّد 115 حصانًا مع منحنى عزم دوران محسّن للقيادة التقنية خارج الطرق.",
          "كما خضع الإطار للمراجعة، وسمح استخدام المواد المركبة بتوفير 3 كيلوغرامات إضافية. وبوزن جاف يبلغ 194 كغم، تستعد DesertX 2026 لتكون مرجعًا في فئة دراجات المغامرة متوسطة الحجم."
      ]
    }
  },
{
    "id": "ducati-introduces-limited-edition-formula-73",
    "title": {
      "fr": "Ducati présente l'édition limitée Formula 73",
      "en": "Ducati Introduces Limited Edition Formula 73",
      "es": "Ducati presenta la edición limitada Formula 73",
      "it": "Ducati presenta l'edizione limitata Formula 73",
      "ar": "دوكاتي تقدم الإصدار المحدود Formula 73"
    },
    "excerpt": {
      "fr": "Un hommage à l'héritage de Ducati avec une production limitée à 873 unités.",
      "en": "A tribute to Ducati's heritage with limited production of 873 units.",
      "es": "Un tributo a la herencia de Ducati con una producción limitada de 873 unidades.",
      "it": "Un omaggio all'eredità Ducati con una produzione limitata di 873 unità.",
      "ar": "تحية لإرث دوكاتي بإنتاج محدود لا يتجاوز 873 وحدة."
    },
    "image": importNewsImgSorted5,
    "category": "New Bikes",
    "readTime": "2 min",
    "body": {
      "fr": [
        "Ducati célèbre son histoire avec la nouvelle 'Formula 73', une édition limitée basée sur la Panigale V4. Cette machine arbore une livrée inspirée par la célèbre 750 Super Sport qui a remporté Imola en 1972.",
        "Seulement 873 exemplaires seront produits, chacun numéroté sur la tête de fourche. Outre sa peinture spéciale, la moto est équipée de jantes en magnésium et d'un échappement Akrapovič en titane de série.",
        "Les propriétaires recevront également un certificat d'authenticité et une housse de moto assortie. C'est une pièce de collection qui promet des performances de pointe sur piste."
      ],
      "en": [
        "Ducati celebrates its history with the new 'Formula 73', a limited edition based on the Panigale V4. This machine features a livery inspired by the famous 750 Super Sport that won at Imola in 1972.",
        "Only 873 units will be produced, each numbered on the triple clamp. In addition to its special paint, the bike is equipped with magnesium wheels and a titanium Akrapovič exhaust as standard.",
        "Owners will also receive a certificate of authenticity and a matching bike cover. It's a collector's piece that promises top-tier track performance."
      ],
      "es": [
        "Ducati celebra su historia con la nueva 'Formula 73', una edición limitada basada en la Panigale V4. Esta máquina presenta una decoración inspirada en la famosa 750 Super Sport que ganó en Imola en 1972.",
        "Solo se producirán 873 unidades, cada una numerada en la tija superior. Además de su pintura especial, la moto está equipada de serie con llantas de magnesio y un escape Akrapovič de titanio.",
        "Los propietarios también recibirán un certificado de autenticidad y una funda para la moto a juego. Es una pieza de colección que promete un rendimiento en pista de primer nivel."
      ],
      "it": [
        "Ducati celebra la sua storia con la nuova 'Formula 73', un'edizione limitata basata sulla Panigale V4. Questa macchina presenta una livrea ispirata alla famosa 750 Super Sport che vinse ad Imola nel 1972.",
        "Verranno prodotte solo 873 unità, ciascuna numerata sulla piastra dello sterzo. Oltre alla sua verniciatura speciale, la moto è dotata di cerchi in magnesio e scarico Akrapovič in titanio di serie.",
        "I proprietari riceveranno anche un certificato di autenticità e un telo coprimoto abbinato. È un pezzo da collezione che promette prestazioni in pista di alto livello."
      ],
      "ar": [
          "تحتفي دوكاتي بتاريخها من خلال 'Formula 73' الجديدة، وهي نسخة محدودة مبنية على Panigale V4. وتتميز هذه الدراجة بكسوة مستوحاة من 750 Super Sport الشهيرة التي فازت في إيمولا عام 1972.",
          "لن يُنتج سوى 873 نسخة، كل واحدة مرقّمة على قاعدة المقود. وإضافة إلى طلائها الخاص، تأتي الدراجة مجهزة قياسيًا بعجلات من المغنيسيوم وعادم أكرابوفيتش من التيتانيوم.",
          "سيحصل المالكون أيضًا على شهادة أصالة وغطاء دراجة مطابق. إنها قطعة للاقتناء تعد بأداء رفيع على الحلبة."
      ]
    }
  },
{
    "id": "indian-s-new-owner-focused-on-core-products-cruisers-baggers-and-touring-models",
    "title": {
      "fr": "Le nouveau propriétaire d'Indian se concentre sur les modèles de base",
      "en": "Indian’s New Owner Focused on Core Products",
      "es": "El nuevo propietario de Indian se centra en los productos principales",
      "it": "Il nuovo proprietario di Indian focalizzato sui prodotti core",
      "ar": "المالك الجديد لشركة إنديان يركّز على المنتجات الأساسية"
    },
    "excerpt": {
      "fr": "Indian Motorcycle devient indépendante de Polaris avec une stratégie laser.",
      "en": "Indian Motorcycle goes independent from Polaris with a laser-focused strategy.",
      "es": "Indian Motorcycle se independiza de Polaris con una estrategia centrada en el láser.",
      "it": "Indian Motorcycle diventa indipendente da Polaris con una strategia focalizzata al laser.",
      "ar": "إنديان موتورسايكل تستقل عن بولاريس باستراتيجية شديدة التركيز."
    },
    "image": importNewsImgSorted9,
    "category": "New Bikes",
    "readTime": "2 min",
    "body": {
      "fr": [
        "Après sa séparation d'avec Polaris, Indian Motorcycle entame un nouveau chapitre sous la direction d'un groupe d'investisseurs privés passionnés. La stratégie est claire : revenir aux racines.",
        "Le nouveau PDG a déclaré que l'entreprise se concentrerait exclusivement sur ses produits phares : les Cruisers, les Baggers et les modèles de Touring. 'Nous ne cherchons pas à être partout, nous voulons être les meilleurs là où l'héritage d'Indian est le plus fort', a-t-il affirmé.",
        "Cela signifie que des projets comme les motos électriques ou les modèles urbains de petite cylindrée sont mis de côté pour le moment au profit de l'amélioration de la gamme Chief et Roadmaster."
      ],
      "en": [
        "Following its separation from Polaris, Indian Motorcycle begins a new chapter under a group of passionate private investors. The strategy is clear: return to the roots.",
        "The new CEO stated that the company will focus exclusively on its flagship products: Cruisers, Baggers, and Touring models. 'We're not looking to be everywhere, we want to be the best where Indian's heritage is strongest,' he said.",
        "This means projects like electric bikes or small-displacement urban models are being sidelined for now in favor of enhancing the Chief and Roadmaster lineups."
      ],
      "es": [
        "Tras su separación de Polaris, Indian Motorcycle comienza un nuevo capítulo bajo un grupo de apasionados inversores privados. La estrategia está clara: volver a las raíces.",
        "El nuevo CEO afirmó que la empresa se centrará exclusivamente en sus productos estrella: Cruisers, Baggers y modelos Touring. 'No buscamos estar en todas partes, queremos ser los mejores donde la herencia de Indian sea más fuerte', dijo.",
        "Esto significa que proyectos como las bicicletas eléctricas o los modelos urbanos de pequeña cilindrada se están dejando de lado por ahora a favor de mejorar las líneas Chief y Roadmaster."
      ],
      "it": [
        "In seguito alla separazione da Polaris, Indian Motorcycle inizia un nuovo capitolo sotto un gruppo di appassionati investitori privati. La strategia è chiara: tornare alle radici.",
        "Il nuovo CEO ha dichiarato che l'azienda si concentrerà esclusivamente sui suoi prodotti di punta: Cruiser, Bagger e modelli Touring. 'Non cerchiamo di essere ovunque, vogliamo essere i migliori dove l'eredità di Indian è più forte', ha affermato.",
        "Ciò significa che progetti come le moto elettriche o i modelli urbani di piccola cilindrata vengono messi da parte per ora a favore del potenziamento delle linee Chief e Roadmaster."
      ],
      "ar": [
          "بعد انفصالها عن بولاريس، تفتح إنديان موتورسايكل فصلًا جديدًا تحت إدارة مجموعة من المستثمرين الخاصين الشغوفين. الاستراتيجية واضحة: العودة إلى الجذور.",
          "صرّح الرئيس التنفيذي الجديد بأن الشركة ستركز حصريًا على منتجاتها الرائدة: الكروزر والباغر وطرازات التورينغ. وقال: «لا نسعى للتواجد في كل مكان، بل نريد أن نكون الأفضل حيث يكون إرث إنديان في أقوى صوره».",
          "هذا يعني أن مشاريع مثل الدراجات الكهربائية أو الطرازات الحضرية صغيرة السعة ستُنحّى جانبًا في الوقت الراهن لصالح تطوير مجموعتي Chief وRoadmaster."
      ]
    }
  },
{
    "id": "owner-of-ktm-husqvarna-and-gasgas-changes-name-to-bajaj-mobility-ag",
    "title": {
      "fr": "Le propriétaire de KTM change de nom pour Bajaj Mobility AG",
      "en": "Owner of KTM Changes Name to Bajaj Mobility AG",
      "es": "El propietario de KTM cambia de nombre a Bajaj Mobility AG",
      "it": "Il proprietario di KTM cambia nome in Bajaj Mobility AG",
      "ar": "مالك KTM يغيّر اسمه إلى Bajaj Mobility AG"
    },
    "excerpt": {
      "fr": "Un changement majeur dans la structure de l'entreprise pour les marques autrichiennes.",
      "en": "A major shift in corporate structure for the Austrian brands.",
      "es": "Un cambio importante en la estructura corporativa de las marcas austriacas.",
      "it": "Un importante cambiamento nella struttura aziendale per i marchi austriaci.",
      "ar": "تحوّل كبير في الهيكل المؤسسي للعلامات النمساوية."
    },
    "image": importNewsImgSorted14,
    "category": "Racing",
    "readTime": "1 min",
    "body": {
      "fr": [
        "Pierer Mobility AG, la société mère de KTM, Husqvarna et GASGAS, a officiellement changé de nom pour devenir Bajaj Mobility AG. Ce changement reflète l'influence croissante du géant indien Bajaj Auto dans le groupe.",
        "Bajaj détient désormais une participation majoritaire, et ce changement de nom symbolise une intégration plus poussée des ressources de fabrication et de développement entre l'Autriche et l'Inde.",
        "Pour les clients, peu de choses changeront dans l'immédiat, car les marques conserveront leurs identités distinctes et leurs centres de design européens."
      ],
      "en": [
        "Pierer Mobility AG, the parent company of KTM, Husqvarna, and GASGAS, has officially changed its name to Bajaj Mobility AG. This shift reflects the growing influence of Indian giant Bajaj Auto within the group.",
        "Bajaj now holds a majority stake, and this name change symbolizes a deeper integration of manufacturing and development resources between Austria and India.",
        "For customers, little will change immediately, as the brands will maintain their distinct identities and European design centers."
      ],
      "es": [
        "Pierer Mobility AG, la empresa matriz de KTM, Husqvarna y GASGAS, ha cambiado oficialmente su nombre a Bajaj Mobility AG. Este cambio refleja la creciente influencia del gigante indio Bajaj Auto dentro del grupo.",
        "Bajaj posee ahora una participación mayoritaria, y este cambio de nombre simboliza una integración más profunda de los recursos de fabricación y desarrollo entre Austria e India.",
        "Para los clientes, poco cambiará de inmediato, ya que las marcas mantendrán sus identidades distintivas y sus centros de diseño europeos."
      ],
      "it": [
        "Pierer Mobility AG, la società madre di KTM, Husqvarna e GASGAS, ha cambiato ufficialmente il proprio nome in Bajaj Mobility AG. Questo cambiamento riflette la crescente influenza del gigante indiano Bajaj Auto all'interno del gruppo.",
        "Bajaj detiene ora una quota di maggioranza e questo cambio di nome simboleggia una più profonda integrazione delle risorse di produzione e sviluppo tra Austria e India.",
        "Per i clienti cambierà poco nell'immediato, poiché i marchi manterranno le loro identità distinte e i centri di design europei."
      ],
      "ar": [
          "غيّرت شركة Pierer Mobility AG، الشركة الأم لـKTM وهوسكفارنا وGASGAS، اسمها رسميًا إلى Bajaj Mobility AG. ويعكس هذا التحول النفوذ المتنامي للعملاق الهندي باجاج أوتو داخل المجموعة.",
          "تمتلك باجاج الآن حصة الأغلبية، ويرمز تغيير الاسم إلى اندماج أعمق لموارد التصنيع والتطوير بين النمسا والهند.",
          "بالنسبة للعملاء، لن يتغير الكثير في المدى القريب، إذ ستحافظ العلامات على هوياتها المميزة ومراكز تصميمها الأوروبية."
      ]
    }
  },
{
    "id": "ktm-super-beast-limited-edition-1390-super-duke-rr",
    "title": {
      "fr": "KTM Super Beast : Édition limitée 1390 Super Duke RR",
      "en": "KTM Super Beast Limited Edition 1390 Super Duke RR",
      "es": "KTM Super Beast Edición Limitada 1390 Super Duke RR",
      "it": "KTM Super Beast Edizione Limitata 1390 Super Duke RR",
      "ar": "KTM Super Beast: نسخة محدودة من 1390 Super Duke RR"
    },
    "excerpt": {
      "fr": "La machine ultime prête pour la piste, limitée à seulement 350 unités.",
      "en": "The ultimate track-ready machine, limited to just 350 units.",
      "es": "La máquina definitiva lista para la pista, limitada a solo 350 unidades.",
      "it": "La macchina definitiva pronta per la pista, limitata a sole 350 unità.",
      "ar": "الآلة المطلقة الجاهزة للحلبة، بإنتاج محدود لا يتجاوز 350 وحدة."
    },
    "image": importNewsImgSorted22,
    "category": "New Bikes",
    "readTime": "3 min",
    "body": {
      "fr": [
        "KTM a lâché la 'Super Beast', la 1390 Super Duke RR. C'est la version la plus extrême de leur roadster emblématique, conçue pour dévorer les circuits.",
        "Grâce à l'utilisation massive de fibre de carbone et de pièces en aluminium usiné, la moto pèse 11 kg de moins que la version standard. Avec 190 chevaux pour un poids plume, le rapport poids-puissance est tout simplement phénoménal.",
        "La suspension WP Apex Pro est entièrement réglable et a été calibrée spécifiquement pour une utilisation sur piste. Seulement 350 unités seront disponibles dans le monde entier."
      ],
      "en": [
        "KTM has unleashed the 'Super Beast', the 1390 Super Duke RR. It is the most extreme version of their iconic roadster, designed to dominate the track.",
        "Through the extensive use of carbon fiber and CNC-machined aluminum parts, the bike weighs 11 kg less than the standard version. With 190 horsepower and lightweight construction, the power-to-weight ratio is phenomenal.",
        "The WP Apex Pro suspension is fully adjustable and has been calibrated specifically for track use. Only 350 units will be available worldwide."
      ],
      "es": [
        "KTM ha desatado a la 'Super Beast', la 1390 Super Duke RR. Es la versión más extrema de su icónica roadster, diseñada para dominar la pista.",
        "Mediante el uso extensivo de fibra de carbono y piezas de aluminio mecanizadas por CNC, la moto pesa 11 kg menos que la versión estándar. Con 190 caballos de fuerza y una construcción ligera, la relación potencia-peso es fenomenal.",
        "La suspensión WP Apex Pro es totalmente ajustable y ha sido calibrada específicamente para su uso en pista. Solo 350 unidades estarán disponibles en todo el mundo."
      ],
      "it": [
        "KTM ha scatenato la 'Super Beast', la 1390 Super Duke RR. È la versione più estrema della loro iconica roadster, progettata per dominare la pista.",
        "Attraverso l'uso estensivo di fibra di carbonio e parti in alluminio lavorate a CNC, la moto pesa 11 kg in meno rispetto alla versione standard. Con 190 cavalli e una costruzione leggera, il rapporto peso-potenza è fenomenale.",
        "Le sospensioni WP Apex Pro sono completamente regolabili e sono state calibrate specificamente per l'uso in pista. Solo 350 unità saranno disponibili in tutto il mondo."
      ],
      "ar": [
          "أطلقت KTM وحشها 'Super Beast'، أي 1390 Super Duke RR. إنها النسخة الأكثر تطرفًا من الرودستر الأيقوني للعلامة، صُممت للسيطرة على الحلبات.",
          "بفضل الاستخدام المكثف لألياف الكربون وقطع الألمنيوم المشغولة بدقة، تزن الدراجة 11 كغم أقل من النسخة القياسية. ومع 190 حصانًا وبنية خفيفة، فإن نسبة القوة إلى الوزن هائلة ببساطة.",
          "نظام التعليق WP Apex Pro قابل للضبط بالكامل وتمت معايرته خصيصًا للاستخدام على الحلبة. لن تتوفر سوى 350 وحدة حول العالم."
      ]
    }
  },
{
    "id": "zxmoto-s-passionate-owner-drives-brand-to-success-in-wss",
    "title": {
      "fr": "Le propriétaire passionné de ZXMOTO mène la marque au succès en WSS",
      "en": "ZXMOTO’s Passionate Owner Drives Brand to Success in WSS",
      "es": "El apasionado propietario de ZXMOTO impulsa la marca al éxito en WSS",
      "it": "L'appassionato proprietario di ZXMOTO porta il marchio al successo in WSS",
      "ar": "مالك ZXMOTO الشغوف يقود العلامة نحو النجاح في بطولة WSS"
    },
    "excerpt": {
      "fr": "ZXMOTO s'impose comme un concurrent sérieux dans le championnat World Supersport.",
      "en": "ZXMOTO emerges as a serious contender in the World Supersport championship.",
      "es": "ZXMOTO surge como un serio contendiente en el campeonato mundial de Supersport.",
      "it": "ZXMOTO emerge come un serio contendente nel campionato mondiale Supersport.",
      "ar": "ZXMOTO تبرز كمنافس جاد في بطولة العالم سوبرسبورت."
    },
    "image": importNewsImgSorted23,
    "category": "Racing",
    "readTime": "2 min",
    "body": {
      "fr": [
        "ZXMOTO, une marque montante dans le monde de la compétition, a surpris tout le monde cette saison en World Supersport. Derrière ce succès se cache un propriétaire dont la passion pour la course n'a d'égale que son ambition.",
        "L'investissement dans une équipe technique de premier plan et le développement d'une machine agile ont permis à ZXMOTO de rivaliser avec les constructeurs établis comme Yamaha et Kawasaki.",
        "'Nous ne sommes pas ici juste pour participer, nous sommes ici pour gagner', a déclaré le propriétaire après leur première victoire sur le circuit de Donington Park."
      ],
      "en": [
        "ZXMOTO, a rising brand in the racing world, has surprised everyone this season in World Supersport. Behind this success is an owner whose passion for racing is matched only by his ambition.",
        "Investment in a top-tier technical team and the development of an agile machine have allowed ZXMOTO to compete with established manufacturers like Yamaha and Kawasaki.",
        "'We're not just here to participate, we're here to win,' the owner said after their first victory at Donington Park."
      ],
      "es": [
        "ZXMOTO, una marca en ascenso en el mundo de las carreras, ha sorprendido a todos esta temporada en World Supersport. Detrás de este éxito hay un propietario cuya pasión por las carreras solo es comparable a su ambición.",
        "La inversión en un equipo técnico de primer nivel y el desarrollo de una máquina ágil han permitido a ZXMOTO competir con fabricantes establecidos como Yamaha y Kawasaki.",
        "'No estamos aquí solo para participar, estamos aquí para ganar', dijo el propietario tras su primera victoria en el circuito de Donington Park."
      ],
      "it": [
        "ZXMOTO, un marchio in ascesa nel mondo delle corse, ha sorpreso tutti in questa stagione nel World Supersport. Dietro questo successo c'è un proprietario la cui passione per le corse è eguagliata solo dalla sua ambizione.",
        "L'investimento in un team tecnico di alto livello e lo sviluppo di una macchina agile hanno permesso a ZXMOTO di competere con produttori affermati come Yamaha e Kawasaki.",
        "'Non siamo qui solo per partecipare, siamo qui per vincere', ha detto il proprietario dopo la sua prima vittoria sul circuito di Donington Park."
      ],
      "ar": [
          "فاجأت ZXMOTO، العلامة الصاعدة في عالم السباقات، الجميع هذا الموسم في بطولة العالم سوبرسبورت. ووراء هذا النجاح مالكٌ لا يضاهي شغفه بالسباقات سوى طموحه.",
          "الاستثمار في فريق تقني من الطراز الأول وتطوير دراجة رشيقة مكّنا ZXMOTO من منافسة المصنّعين الراسخين مثل ياماها وكاواساكي.",
          "«لسنا هنا للمشاركة فحسب، نحن هنا للفوز»، هكذا صرّح المالك بعد أول انتصار للفريق على حلبة دونينغتون بارك."
      ]
    }
  },
{
    "id": "toprak-razgatlioglu-after-dominating-world-superbike-encounters-hurdles-adapting-to-motogp",
    "title": {
      "fr": "Toprak Razgatlioglu : Des obstacles dans l'adaptation au MotoGP",
      "en": "Toprak Razgatlioglu: Hurdles Adapting to MotoGP",
      "es": "Toprak Razgatlioglu: Obstáculos para adaptarse a MotoGP",
      "it": "Toprak Razgatlioglu: Ostacoli nell'adattamento alla MotoGP",
      "ar": "توبراك رازغاتليوغلو: عقبات في التأقلم مع موتو جي بي"
    },
    "excerpt": {
      "fr": "Le champion WorldSBK fait face à des défis lors de sa première saison en MotoGP.",
      "en": "The WorldSBK champion faces challenges in his debut MotoGP season.",
      "es": "El campeón de WorldSBK se enfrenta a desafíos en su temporada de debut en MotoGP.",
      "it": "Il campione WorldSBK affronta delle sfide nella sua stagione di debutto in MotoGP.",
      "ar": "بطل العالم للسوبربايك يواجه تحديات في موسمه الأول في موتو جي بي."
    },
    "image": importNewsImgSorted24,
    "category": "Racing",
    "readTime": "3 min",
    "body": {
      "fr": [
        "Le passage du World Superbike au MotoGP n'est jamais facile, même pour un talent comme Toprak Razgatlioglu. Après avoir dominé le SBK, le pilote turc découvre la complexité des prototypes de Grand Prix.",
        "Les pneus Michelin et les freins en carbone demandent un style de pilotage radicalement différent de celui qu'il utilisait sur sa BMW de Superbike. 'La moto est incroyablement rapide, mais elle demande une précision que je n'ai jamais connue auparavant', a admis Toprak.",
        "Malgré quelques chutes lors des premiers tests, son équipe reste confiante. Son talent naturel pour le freinage tardif devrait devenir un atout majeur une fois qu'il aura maîtrisé l'électronique complexe du MotoGP."
      ],
      "en": [
        "The transition from World Superbike to MotoGP is never easy, even for a talent like Toprak Razgatlioglu. After dominating SBK, the Turkish rider is discovering the complexity of Grand Prix prototypes.",
        "Michelin tires and carbon brakes require a radically different riding style than what he used on his Superbike. 'The bike is incredibly fast, but it demands precision I've never experienced before,' Toprak admitted.",
        "Despite a few crashes in early testing, his team remains confident. His natural talent for late braking is expected to become a major asset once he masters the complex MotoGP electronics."
      ],
      "es": [
        "La transición de World Superbike a MotoGP nunca es fácil, incluso para un talento como Toprak Razgatlioglu. Después de dominar SBK, el piloto turco está descubrendo la complejidad de los prototipos de Gran Premio.",
        "Los neumáticos Michelin y los frenos de carbono requieren un estilo de conducción radicalmente diferente al que usaba en su Superbike. 'La moto es increíblemente rápida, pero exige una precisión que nunca antes había experimentado', admitió Toprak.",
        "A pesar de algunas caídas en las primeras pruebas, su equipo mantiene la confianza. Se espera que su talento natural para el frenado tardío se convierta en una ventaja importante una vez que domine la compleja electrónica de MotoGP."
      ],
      "it": [
        "Il passaggio dalla World Superbike alla MotoGP non è mai facile, nemmeno per un talento come Toprak Razgatlioglu. Dopo aver dominato la SBK, il pilota turco sta scoprendo la complessità dei prototipi del Gran Premio.",
        "I pneumatici Michelin e i freni in carbonio richiedono uno stile di guida radicalmente diverso da quello utilizzato sulla sua Superbike. 'La moto è incredibilmente veloce, ma richiede una precisione che non ho mai sperimentato prima', ha ammesso Toprak.",
        "Nonostante alcune cadute nei primi test, la sua squadra rimane fiduciosa. Il suo talento naturale per la frenata tardiva dovrebbe diventare una risorsa importante una volta acquisita la padronanza della complessa elettronica della MotoGP."
      ],
      "ar": [
          "الانتقال من بطولة العالم للسوبربايك إلى موتو جي بي ليس سهلًا أبدًا، حتى لموهبة مثل توبراك رازغاتليوغلو. فبعد هيمنته على SBK، يكتشف السائق التركي مدى تعقيد نماذج الجائزة الكبرى.",
          "تتطلب إطارات ميشلان والمكابح الكربونية أسلوب قيادة مختلفًا جذريًا عمّا اعتاده على دراجة السوبربايك. واعترف توبراك: «الدراجة سريعة بشكل لا يصدق، لكنها تتطلب دقة لم أختبرها من قبل».",
          "رغم بعض السقطات في الاختبارات الأولى، يبقى فريقه واثقًا. ومن المتوقع أن تتحول موهبته الطبيعية في الكبح المتأخر إلى سلاح رئيسي بمجرد إتقانه إلكترونيات موتو جي بي المعقدة."
      ]
    }
  },
{
    "id": "md-preview-of-2026-motogp-championship-series",
    "title": {
      "fr": "Aperçu MD de la saison MotoGP 2026",
      "en": "MD Preview of 2026 MotoGP Championship Series",
      "es": "Avance MD de la temporada MotoGP 2026",
      "it": "Anteprima MD della stagione MotoGP 2026",
      "ar": "نظرة استباقية على بطولة موتو جي بي 2026"
    },
    "excerpt": {
      "fr": "Tout ce que vous devez savoir avant le coup d'envoi de la saison 2026.",
      "en": "Everything you need to know before the 2026 season kicks off.",
      "es": "Todo lo que necesitas saber antes de que comience la temporada 2026.",
      "it": "Tutto quello che c'è da sapere prima dell'inizio della stagione 2026.",
      "ar": "كل ما تحتاج معرفته قبل انطلاق موسم 2026."
    },
    "image": importNewsImgSorted25,
    "category": "Racing",
    "readTime": "4 min",
    "body": {
      "fr": [
        "La saison 2026 de MotoGP s'annonce comme l'une des plus imprévisibles de la décennie. Avec de nouveaux règlements techniques visant à réduire l'aéro et les dispositifs de hauteur de caisse, le pilotage pur revient sur le devant de la scène.",
        "Les transferts de pilotes ont également secoué le paddock. Marc Marquez chez Ducati d'usine et le passage de Jorge Martin chez Aprilia créent une dynamique totalement nouvelle.",
        "Nous prévoyons une lutte acharnée entre quatre constructeurs. Aprilia semble avoir pris une légère avance lors des tests hivernaux, mais Ducati reste la référence en termes de puissance brute et de données collectées."
      ],
      "en": [
        "The 2026 MotoGP season is shaping up to be one of the most unpredictable of the decade. With new technical regulations aimed at reducing aero and ride-height devices, pure riding is coming back to the forefront.",
        "Rider transfers have also shaken up the paddock. Marc Marquez at factory Ducati and Jorge Martin's move to Aprilia create a totally new dynamic.",
        "We expect a fierce battle between four manufacturers. Aprilia seems to have taken a slight lead in winter testing, but Ducati remains the benchmark in terms of raw power and collected data."
      ],
      "es": [
        "La temporada 2026 de MotoGP se perfila como una de las más impredecibles de la década. Con nuevas regulaciones técnicas destinadas a reducir la aerodinámica y los dispositivos de altura, la conducción pura vuelve a estar a la vanguardia.",
        "Los traspasos de pilotos también han sacudido el paddock. Marc Márquez en la Ducati de fábrica y el paso de Jorge Martín a Aprilia crean una dinámica totalmente nueva.",
        "Esperamos una batalla feroz entre cuatro fabricantes. Aprilia parece haber tomado una ligera ventaja en las pruebas de invierno, pero Ducati sigue siendo el punto de referencia en términos de potencia bruta y datos recopilados."
      ],
      "it": [
        "La stagione MotoGP 2026 si preannuncia come una delle più imprevedibili del decennio. Con i nuovi regolamenti tecnici volti a ridurre l'aerodinamica e i dispositivi di altezza, la guida pura sta tornando alla ribalta.",
        "Anche i trasferimenti dei piloti hanno scosso il paddock. Marc Marquez alla Ducati ufficiale e il passaggio di Jorge Martin all'Aprilia creano una dinamica totalmente nuova.",
        "Ci aspettiamo una battaglia feroce tra quattro produttori. L'Aprilia sembra aver preso un leggero vantaggio nei test invernali, ma la Ducati rimane il punto di riferimento in termini di potenza pura e dati raccolti."
      ],
      "ar": [
          "يلوح موسم موتو جي بي 2026 كواحد من أكثر المواسم غموضًا في العقد الأخير. فمع اللوائح التقنية الجديدة الهادفة إلى الحد من الديناميكا الهوائية وأنظمة خفض الارتفاع، تعود القيادة الخالصة إلى الواجهة.",
          "انتقالات السائقين هزّت البادوك أيضًا. فوجود مارك ماركيز في فريق دوكاتي الرسمي وانتقال خورخي مارتين إلى أبريليا يخلقان ديناميكية جديدة تمامًا.",
          "نتوقع معركة شرسة بين أربعة مصنّعين. يبدو أن أبريليا اكتسبت أفضلية طفيفة في الاختبارات الشتوية، لكن دوكاتي تبقى المرجع من حيث القوة الخام والبيانات المتراكمة."
      ]
    }
  },
{
    "id": "new-bmw-f-450-gs-debuts-at-eicma-riding-fest",
    "title": {
      "fr": "La nouvelle BMW F 450 GS fait ses débuts à l'EICMA Riding Fest",
      "en": "New BMW F 450 GS Debuts at EICMA Riding Fest",
      "es": "La nueva BMW F 450 GS debuta en el EICMA Riding Fest",
      "it": "All'EICMA Riding Fest in prova c'è anche la nuova BMW F 450 GS",
      "ar": "BMW F 450 GS الجديدة تظهر لأول مرة في مهرجان EICMA Riding Fest"
    },
    "excerpt": {
      "fr": "BMW Motorrad présente l'adventure compacte F 450 GS lors de l'EICMA Riding Fest à Misano.",
      "en": "BMW Motorrad debuts the new F 450 GS adventure bike at the EICMA Riding Fest in Misano.",
      "es": "BMW Motorrad presenta la nueva moto de aventura F 450 GS en el EICMA Riding Fest de Misano.",
      "it": "BMW Motorrad porta al debutto dinamico la nuova adventure bike F 450 GS a Misano.",
      "ar": "بي إم دبليو موتوراد تقدم دراجة المغامرة الجديدة F 450 GS في مهرجان EICMA Riding Fest في ميزانو."
    },
    "image": newsNew0,
    "category": "New Bikes",
    "readTime": "2 min",
    "body": {
      "fr": [
        "BMW Motorrad, parmi les marques présentes à l'EICMA Riding Fest 2026 de Misano, lance le début dynamique de la nouvelle moto d'aventure F 450 GS.",
        "Conçue pour les détenteurs du permis A2, la nouvelle adventure compacte combine accessibilité et esprit GS, grâce au bicylindre en ligne de 420 cm3 et 48 ch, à l'embrayage Easy Ride et à des solutions techniques dérivées des modèles haut de gamme.",
        "Lors de l'événement de Misano, qui en est à sa troisième édition cette année, le public pourra l'essayer en participant à des tests dédiés, afin d'évaluer son agilité, son confort et sa polyvalence aussi bien sur asphalte qu'en tout-terrain.",
        "Outre la F 450 GS, toute la gamme BMW Motorrad sera disponible, tandis qu'en piste il sera possible d'enfourcher la BMW S 1000 RR pour vivre une expérience de conduite immersive."
      ],
      "en": [
        "BMW Motorrad, among the brands present at the EICMA Riding Fest 2026 in Misano, brings the new F 450 GS adventure bike to its dynamic debut.",
        "Designed for A2 license holders, the new compact adventure combines accessibility and GS spirit, thanks to the 420 cc, 48 hp parallel-twin, the Easy Ride Clutch, and technical solutions derived from high-end models.",
        "During the Misano event, now in its third edition, the public will be able to try it by participating in dedicated test rides, evaluating its agility, comfort, and versatility on both asphalt and off-road.",
        "In addition to the F 450 GS, the entire BMW Motorrad range will be available, while on the track riders can hop on the BMW S 1000 RR for an immersive riding experience."
      ],
      "es": [
        "BMW Motorrad, entre las marcas presentes en el EICMA Riding Fest 2026 de Misano, trae el debut dinámico de la nueva moto de aventura F 450 GS.",
        "Diseñada para los titulares del permiso A2, la nueva aventura compacta combina accesibilidad y espíritu GS, gracias al bicilíndrico en línea de 420 cc y 48 CV, el embrague Easy Ride Clutch y soluciones técnicas derivadas de los modelos de gama alta.",
        "Durante el evento de Misano, que este año llega a su tercera edición, el público podrá probarla participando en pruebas de conducción dedicadas, para evaluar su agilidad, confort y versatilidad tanto en asfalto como en off-road.",
        "Además de la F 450 GS, estará disponible toda la gama de BMW Motorrad, mientras que en pista se podrá subir a la BMW S 1000 RR para vivir una experiencia de conducción envolvente."
      ],
      "it": [
        "BMW Motorrad, tra i brand presenti all’EICMA Riding Fest 2026 di Misano, porta al debutto dinamico la nuova adventure bike F 450 GS.",
        "Pensata per i possessori di patente A2, la nuova adventure compatta combina accessibilità e spirito GS, grazie al bicilindrico in linea da 420 cc e 48 CV, alla frizione Easy Ride Clutch e a soluzioni tecniche derivate dai modelli di fascia alta.",
        "Durante l’evento di Misano, il pubblico potrà provarla partecipando a test ride dedicati, così da valutarne agilità, comfort e versatilità sia su asfalto sia in off-road.",
        "Oltre alla F 450 GS, sarà disponibile l’intera gamma BMW Motorrad, mentre in pista si potrà salire in sella alla BMW S 1000 RR per vivere un’esperienza di guida coinvolgente."
      ],
      "ar": [
          "تقدم بي إم دبليو موتوراد، من بين العلامات الحاضرة في مهرجان EICMA Riding Fest 2026 في ميزانو، الظهور الديناميكي الأول لدراجة المغامرة الجديدة F 450 GS.",
          "صُممت الدراجة لحاملي رخصة A2، وتجمع هذه المغامِرة المدمجة الجديدة بين سهولة الوصول وروح GS، بفضل المحرك الثنائي المتوازي سعة 420 سي سي بقوة 48 حصانًا، وقابض Easy Ride، وحلول تقنية مستمدة من الطرازات الأعلى فئة.",
          "خلال فعالية ميزانو، التي تصل هذا العام إلى نسختها الثالثة، سيتمكن الجمهور من تجربتها عبر جولات اختبار مخصصة لتقييم رشاقتها وراحتها وتعدد استخداماتها على الأسفلت وخارج الطرق على حد سواء.",
          "وإضافة إلى F 450 GS، ستكون مجموعة بي إم دبليو موتوراد كاملة متاحة، بينما يمكن على الحلبة امتطاء BMW S 1000 RR لعيش تجربة قيادة غامرة."
      ]
    }
  },
{
    "id": "benelli-bkx-300-and-bkx-300-s-two-souls-one-engine",
    "title": {
      "fr": "Benelli BKX 300 et BKX 300 S : deux âmes, un seul moteur",
      "en": "Benelli BKX 300 and BKX 300 S: Two Souls, One Engine",
      "es": "Benelli BKX 300 y BKX 300 S: dos almas, un solo motor",
      "it": "Benelli BKX 300 e BKX 300 S due anime, un solo motore",
      "ar": "بينيلي BKX 300 وBKX 300 S: روحان ومحرك واحد"
    },
    "excerpt": {
      "fr": "Benelli présente les nouvelles BKX 300 et BKX 300 S, partageant le même cœur mais avec des personnalités distinctes.",
      "en": "Benelli introduces the new BKX 300 and BKX 300 S, sharing the same heart but with distinct personalities.",
      "es": "Benelli presenta las nuevas BKX 300 y BKX 300 S, que comparten el mismo corazón pero con personalidades distintas.",
      "it": "Benelli presenta le nuove BKX 300 e BKX 300 S, che condividono lo stesso cuore ma con personalità distinte.",
      "ar": "بينيلي تقدم BKX 300 وBKX 300 S الجديدتين، تتشاركان القلب نفسه بشخصيتين مختلفتين."
    },
    "image": newsNew2,
    "category": "New Bikes",
    "readTime": "2 min",
    "body": {
      "fr": [
        "Benelli propose deux interprétations différentes autour du même moteur de 300 cm3. La BKX 300 est l'aventure compacte, tandis que la BKX 300 S est la version naked plus urbaine.",
        "Le moteur est un monocylindre à refroidissement liquide développant environ 30 ch, parfait pour les jeunes motards et ceux qui recherchent une machine légère et économe.",
        "Le design est moderne et distinctif, avec des lignes tendues qui rappellent les modèles de plus grosse cylindrée de la marque de Pesaro."
      ],
      "en": [
        "Benelli offers two different interpretations around the same 300 cc engine. The BKX 300 is the compact adventure, while the BKX 300 S is the more urban naked version.",
        "The engine is a liquid-cooled single-cylinder developing around 30 hp, perfect for young riders and those looking for a lightweight and economical machine.",
        "The design is modern and distinctive, with sharp lines reminiscent of the larger displacement models from the Pesaro brand."
      ],
      "es": [
        "Benelli ofrece dos interpretaciones diferentes en torno al mismo motor de 300 cc. La BKX 300 es la aventura compacta, mientras que la BKX 300 S es la versión naked más urbana.",
        "El motor es un monocilíndrico refrigerado por líquido que desarrolla unos 30 CV, perfecto para los jóvenes motoristas y los que buscan una máquina ligera y económica.",
        "El diseño es moderno y distintivo, con líneas afiladas que recuerdan a los modelos de mayor cilindrada de la marca de Pesaro."
      ],
      "it": [
        "Benelli propone due diverse interpretazioni attorno allo stesso motore da 300 cc. La BKX 300 è l'adventure compatta, mentre la BKX 300 S è la versione naked più urbana.",
        "Il motore è un monocilindrico raffreddato a liquido che sviluppa circa 30 CV, perfetto per i giovani motociclisti e per chi cerca una macchina leggera ed economica.",
        "Il design è moderno e distintivo, con linee tese che ricordano i modelli di cilindrata superiore della casa di Pesaro."
      ],
      "ar": [
          "تقدم بينيلي قراءتين مختلفتين حول المحرك نفسه سعة 300 سي سي. فـBKX 300 هي دراجة المغامرة المدمجة، بينما BKX 300 S هي النسخة النيكد الأكثر حضرية.",
          "المحرك أحادي الأسطوانة مبرَّد بالسائل يولّد نحو 30 حصانًا، وهو مثالي للسائقين الشباب ولمن يبحث عن دراجة خفيفة واقتصادية.",
          "التصميم عصري ومميز، بخطوط حادة تذكّر بطرازات السعات الأكبر لعلامة بيزارو."
      ]
    }
  },
{
    "id": "ducati-reinvents-the-hypermotard-for-2026",
    "title": {
      "fr": "Ducati réinvente l'Hypermotard pour 2026",
      "en": "Ducati Reinvents the Hypermotard for 2026",
      "es": "Ducati reinventa la Hypermotard para 2026",
      "it": "Ducati reinventa l'Hypermotard per il 2026",
      "ar": "دوكاتي تعيد ابتكار Hypermotard لعام 2026"
    },
    "excerpt": {
      "fr": "Plus légère, plus puissante et plus technologique : la nouvelle Hypermotard est arrivée.",
      "en": "Lighter, more powerful, and more technological: the new Hypermotard has arrived.",
      "es": "Más ligera, más potente y más tecnológica: la nueva Hypermotard ha llegado.",
      "it": "Più leggera, più potente e più tecnologica: la nuova Hypermotard è arrivata.",
      "ar": "أخف وأقوى وأكثر تقنية: وصلت Hypermotard الجديدة."
    },
    "image": newsNew3,
    "category": "New Bikes",
    "readTime": "3 min",
    "body": {
      "fr": [
        "Ducati continue de repousser les limites avec l'Hypermotard 2026. La machine a subi une cure d'amincissement radicale tout en gagnant en puissance.",
        "Le nouveau châssis offre une agilité sans précédent, faisant de cette moto l'arme ultime pour les routes sinueuses et les circuits de karting.",
        "L'électronique de pointe, dérivée de la Panigale V4, assure un contrôle total dans toutes les situations, du wheeling contrôlé au freinage en courbe."
      ],
      "en": [
        "Ducati continues to push boundaries with the 2026 Hypermotard. The machine has undergone a radical weight reduction while gaining power.",
        "The new chassis offers unprecedented agility, making this bike the ultimate weapon for twisty roads and kart tracks.",
        "State-of-the-art electronics, derived from the Panigale V4, ensure total control in all situations, from controlled wheelies to cornering ABS."
      ],
      "es": [
        "Ducati sigue superando los límites con la Hypermotard 2026. La máquina se ha sometido a una reducción de peso radical a la vez que ha ganado potencia.",
        "El nuevo chasis ofrece una agilidad sin precedentes, convirtiendo a esta moto en el arma definitiva para carreteras sinuosas y pistas de karting.",
        "La electrónica de vanguardia, derivada de la Panigale V4, garantiza un control total en todas las situaciones, desde caballitos controlados hasta ABS en curva."
      ],
      "it": [
        "Ducati continua a spostare i confini con l'Hypermotard 2026. La macchina è stata sottoposta a una radicale riduzione del peso guadagnando allo stesso tempo potenza.",
        "Il nuovo telaio offre un'agilità senza precedenti, rendendo questa moto l'arma definitiva per le strade tortuose e le piste da kart.",
        "L'elettronica all'avanguardia, derivata dalla Panigale V4, assicura il controllo totale in tutte le situazioni, dalle impennate controllate all'ABS cornering."
      ],
      "ar": [
          "تواصل دوكاتي تجاوز الحدود مع Hypermotard 2026. فقد خضعت الدراجة لتخفيض جذري في الوزن مع زيادة في القوة.",
          "يوفر الإطار الجديد رشاقة غير مسبوقة، ما يجعل هذه الدراجة السلاح الأمثل للطرق المتعرجة وحلبات الكارتينغ.",
          "تضمن الإلكترونيات المتطورة، المستمدة من Panigale V4، تحكمًا كاملاً في جميع الحالات، من الويلي المنضبط إلى نظام ABS في المنعطفات."
      ]
    }
  },
{
    "id": "honda-debuts-v3r-900-prototype-at-eicma",
    "title": {
      "fr": "Honda présente le prototype V3R 900 à l'EICMA",
      "en": "Honda Debuts V3R 900 Prototype at EICMA",
      "es": "Honda presenta el prototipo V3R 900 en el EICMA",
      "it": "Honda debutta con il prototipo V3R 900 a EICMA",
      "ar": "هوندا تكشف عن النموذج الأولي V3R 900 في معرض EICMA"
    },
    "excerpt": {
      "fr": "Le retour du moteur V3 ? Honda surprend tout le monde avec un concept innovant.",
      "en": "Return of the V3 engine? Honda surprises everyone with an innovative concept.",
      "es": "¿Vuelve el motor V3? Honda sorprende a todos con un concepto innovador.",
      "it": "Il ritorno del motore V3? Honda sorprende tutti con un concetto innovativo.",
      "ar": "عودة محرك V3؟ هوندا تفاجئ الجميع بمفهوم مبتكر."
    },
    "image": newsNew4,
    "category": "New Bikes",
    "readTime": "3 min",
    "body": {
      "fr": [
        "Honda a fait sensation à l'EICMA en dévoilant le prototype V3R 900. Cette machine utilise une configuration moteur V3 unique, une première depuis longtemps dans la production de série.",
        "Le moteur combine deux cylindres à l'avant et un à l'arrière, offrant une compacité exceptionnelle et une sonorité unique.",
        "Bien qu'il s'agisse encore d'un prototype, Honda a laissé entendre qu'une version de production pourrait voir le jour très bientôt, ciblant le segment des sportives de moyenne cylindrée."
      ],
      "en": [
        "Honda caused a stir at EICMA by unveiling the V3R 900 prototype. This machine uses a unique V3 engine configuration, a first in mass production for a long time.",
        "The engine combines two cylinders at the front and one at the rear, offering exceptional compactness and a unique sound.",
        "While still a prototype, Honda hinted that a production version could arrive very soon, targeting the mid-size sportbike segment."
      ],
      "es": [
        "Honda causó un gran revuelo en el EICMA al presentar el prototipo V3R 900. Esta máquina utiliza una configuración de motor V3 única, la primera en la producción en serie en mucho tiempo.",
        "El motor combina dos cilindros en la parte delantera y uno en la trasera, ofreciendo una compacidad excepcional y un sonido único.",
        "Aunque todavía es un prototipo, Honda insinuó que una versión de producción podría llegar muy pronto, apuntando al segmento de las motos deportivas de tamaño medio."
      ],
      "it": [
        "Honda ha fatto scalpore a EICMA svelando il prototipo V3R 900. Questa macchina utilizza un'unica configurazione del motore V3, una prima assoluta nella produzione di serie da molto tempo a questa parte.",
        "Il motore combina due cilindri all'anteriore e uno al posteriore, offrendo un'eccezionale compattezza e un sound unico.",
        "Sebbene sia ancora un prototipo, Honda ha lasciato intendere che una versione di produzione potrebbe arrivare molto presto, puntando al segmento delle sportive di media cilindrata."
      ],
      "ar": [
          "أحدثت هوندا ضجة في معرض EICMA بكشفها عن النموذج الأولي V3R 900. تستخدم هذه الدراجة تكوين محرك V3 فريدًا، في سابقة لم تشهدها الإنتاجات التسلسلية منذ زمن طويل.",
          "يجمع المحرك بين أسطوانتين في الأمام وواحدة في الخلف، ما يمنحه اندماجًا استثنائيًا وصوتًا فريدًا.",
          "ورغم أنها لا تزال نموذجًا أوليًا، ألمحت هوندا إلى أن نسخة إنتاجية قد ترى النور قريبًا جدًا، مستهدفة فئة الدراجات الرياضية متوسطة الحجم."
      ]
    }
  },
{
    "id": "ktm-unveils-production-990-rc-r",
    "title": {
      "fr": "KTM dévoile la 990 RC R de série",
      "en": "KTM Unveils Production 990 RC R",
      "es": "KTM presenta la 990 RC R de producción",
      "it": "KTM svela la 990 RC R di produzione",
      "ar": "KTM تكشف عن نسخة الإنتاج من 990 RC R"
    },
    "excerpt": {
      "fr": "La supersportive que tout le monde attendait est enfin là. Prête pour la course ?",
      "en": "The supersport bike everyone was waiting for is finally here. Ready to race?",
      "es": "La moto supersport que todos esperaban por fin está aquí. ¿Lista para correr?",
      "it": "La supersportiva che tutti stavano aspettando è finalmente arrivata. Ready to race?",
      "ar": "الدراجة السوبرسبورت التي انتظرها الجميع وصلت أخيرًا. جاهزون للسباق؟"
    },
    "image": newsNew5,
    "category": "New Bikes",
    "readTime": "3 min",
    "body": {
      "fr": [
        "KTM revient en force sur le segment des sportives de route avec la 990 RC R. Basée sur le moteur de la 990 Duke, cette machine est carénée et optimisée pour la piste.",
        "Avec un cadre en acier tubulaire rigide et des suspensions WP haut de gamme, elle promet d'être l'une des motos les plus efficaces de sa catégorie.",
        "Le design est radical, avec des ailerons aérodynamiques intégrés et une position de conduite purement sportive."
      ],
      "en": [
        "KTM returns in force to the road sport segment with the 990 RC R. Based on the 990 Duke engine, this machine is faired and optimized for the track.",
        "With a rigid tubular steel frame and high-end WP suspension, it promises to be one of the most efficient bikes in its category.",
        "The design is radical, with integrated aerodynamic wings and a purely sporty riding position."
      ],
      "es": [
        "KTM vuelve con fuerza al segmento de las deportivas de carretera con la 990 RC R. Basada en el motor de la 990 Duke, esta máquina está carenada y optimizada para la pista.",
        "Con un chasis rígido de tubo de acero y suspensiones WP de alta gama, promete ser una de las motos más eficientes de su categoría.",
        "El diseño es radical, con alerones aerodinámicos integrados y una posición de conducción puramente deportiva."
      ],
      "it": [
        "KTM torna in forze nel segmento delle sportive stradali con la 990 RC R. Basata sul motore della 990 Duke, questa macchina è carenata e ottimizzata per la pista.",
        "Con un rigido telaio in tubi d'acciaio e sospensioni WP di alta gamma, promette di essere una delle moto più efficaci della sua categoria.",
        "Il design è radicale, con ali aerodinamiche integrate e una posizione di guida puramente sportiva."
      ],
      "ar": [
          "تعود KTM بقوة إلى فئة الرياضيات الطرقية مع 990 RC R. الدراجة مبنية على محرك 990 Duke، وهي مغطاة بالكامل ومحسّنة للحلبة.",
          "بإطار أنبوبي فولاذي صلب ونظام تعليق WP رفيع المستوى، تعد بأن تكون واحدة من أكثر الدراجات فاعلية في فئتها.",
          "التصميم جذري، بأجنحة هوائية مدمجة ووضعية قيادة رياضية خالصة."
      ]
    }
  },
{
    "id": "moto-morini-range-ready-for-test-rides-at-eicma",
    "title": {
      "fr": "Moto Morini : la gamme prête pour les essais à l'EICMA",
      "en": "Moto Morini: Range Ready for Test Rides at EICMA",
      "es": "Moto Morini: gama lista para pruebas de manejo en el EICMA",
      "it": "Moto Morini, i modelli in gamma pronti per i test ride",
      "ar": "موتو موريني: التشكيلة جاهزة لجولات الاختبار في معرض EICMA"
    },
    "excerpt": {
      "fr": "Découvrez et essayez les nouveaux modèles Moto Morini dans l'espace Touring Experience.",
      "en": "Discover and try the new Moto Morini models in the Touring Experience area.",
      "es": "Descubre y prueba los nuevos modelos de Moto Morini en el área Touring Experience.",
      "it": "Scopri e prova i nuovi modelli Moto Morini nell'area Touring Experience.",
      "ar": "اكتشف وجرّب طرازات موتو موريني الجديدة في منطقة Touring Experience."
    },
    "image": newsNew6,
    "category": "New Bikes",
    "readTime": "2 min",
    "body": {
      "fr": [
        "Moto Morini invite les passionnés à tester ses derniers modèles lors de l'EICMA. Des machines comme la X-Cape et la Seiemmezzo sont prêtes pour l'action.",
        "L'accent est mis sur l'expérience de conduite, avec des parcours dédiés pour apprécier le caractère des moteurs italiens.",
        "C'est l'occasion idéale pour les futurs acheteurs de se faire une idée précise des performances et du confort offerts par la marque."
      ],
      "en": [
        "Moto Morini invites enthusiasts to test its latest models during EICMA. Machines like the X-Cape and Seiemmezzo are ready for action.",
        "The focus is on the riding experience, with dedicated routes to appreciate the character of the Italian engines.",
        "It's the perfect opportunity for future buyers to get a clear idea of the performance and comfort offered by the brand."
      ],
      "es": [
        "Moto Morini invita a los entusiastas a probar sus últimos modelos durante el EICMA. Máquinas como la X-Cape y la Seiemmezzo están listas para la acción.",
        "El objetivo es la experiencia de conducción, con rutas dedicadas para apreciar el carácter de los motores italianos.",
        "Es la oportunidad perfecta para que los futuros compradores se hagan una idea clara de las prestaciones y el confort que ofrece la marca."
      ],
      "it": [
        "Moto Morini invita gli appassionati a provare i suoi ultimi modelli durante EICMA. Macchine come la X-Cape e la Seiemmezzo sono pronte per l'azione.",
        "L'accento è posto sull'esperienza di guida, con percorsi dedicati per apprezzare il carattere dei motori italiani.",
        "È l'opportunità ideale per i futuri acquirenti di farsi un'idea precisa delle prestazioni e del comfort offerti dal marchio."
      ],
      "ar": [
          "تدعو موتو موريني عشاق الدراجات لتجربة أحدث طرازاتها خلال معرض EICMA. دراجات مثل X-Cape وSeiemmezzo جاهزة للانطلاق.",
          "ينصبّ التركيز على تجربة القيادة، مع مسارات مخصصة لتذوّق شخصية المحركات الإيطالية.",
          "إنها الفرصة المثالية للمشترين المحتملين لتكوين فكرة دقيقة عن الأداء والراحة اللذين تقدمهما العلامة."
      ]
    }
  },
{
    "id": "morbidelli-n125v-ride-it-at-16-dream-big",
    "title": {
      "fr": "Morbidelli N125V : se conduit à 16 ans mais fait rêver en grand",
      "en": "Morbidelli N125V: Ride it at 16, Dream Big",
      "es": "Morbidelli N125V: se conduce a los 16 años pero hace soñar en grande",
      "it": "Morbidelli N125V, si guida a 16 anni ma fa sognare in grande",
      "ar": "موربيديلي N125V: تُقاد في سن السادسة عشرة وتحلّق بالأحلام بعيدًا"
    },
    "excerpt": {
      "fr": "La nouvelle petite Morbidelli veut séduire les jeunes avec un look de grande.",
      "en": "The new small Morbidelli aims to seduce young riders with big-bike looks.",
      "es": "La nueva pequeña Morbidelli pretende seducir a los jóvenes con un aspecto de moto grande.",
      "it": "La nuova piccola Morbidelli punta a sedurre i giovani con un look da grande.",
      "ar": "موربيديلي الصغيرة الجديدة تسعى لإغراء الشباب بمظهر الدراجات الكبيرة."
    },
    "image": newsNew7,
    "category": "New Bikes",
    "readTime": "2 min",
    "body": {
      "fr": [
        "Morbidelli présente la N125V, une moto accessible dès 16 ans qui ne fait aucun compromis sur le style.",
        "Avec son design agressif et ses composants de qualité, elle offre une première expérience valorisante aux nouveaux motards.",
        "Le moteur 125 cm3 est nerveux et économe, idéal pour les déplacements urbains et les premières balades."
      ],
      "en": [
        "Morbidelli introduces the N125V, a bike accessible from age 16 that makes no compromise on style.",
        "With its aggressive design and quality components, it offers a rewarding first experience for new riders.",
        "The 125 cc engine is punchy and economical, ideal for urban commuting and first trips."
      ],
      "es": [
        "Morbidelli presenta la N125V, una moto accesible desde los 16 años que no renuncia al estilo.",
        "Con su diseño agresivo y componentes de calidad, ofrece una primera experiencia gratificante para los nuevos motoristas.",
        "El motor de 125 cc es dinámico y económico, ideal para los desplazamientos urbanos y los primeros viajes."
      ],
      "it": [
        "Morbidelli presenta la N125V, una moto accessibile già a 16 anni che non scende a compromessi con lo stile.",
        "Con il suo design aggressivo e componenti di qualità, offre una prima esperienza gratificante ai nuovi motociclisti.",
        "Il motore 125 cc è brillante ed economico, ideale per gli spostamenti urbani e le prime uscite."
      ],
      "ar": [
          "تقدم موربيديلي N125V، دراجة يمكن قيادتها بدءًا من سن السادسة عشرة دون أي تنازل عن الأناقة.",
          "بتصميمها الجريء ومكوناتها عالية الجودة، توفر تجربة أولى مجزية للسائقين الجدد.",
          "محرك 125 سي سي حيوي واقتصادي، مثالي للتنقلات الحضرية والجولات الأولى."
      ]
    }
  },
{
    "id": "mv-agusta-rush-titanio-revised-engine-and-premium-finishes",
    "title": {
      "fr": "MV Agusta Rush Titanio : moteur revu et finitions haut de gamme",
      "en": "MV Agusta Rush Titanio: Revised Engine and Premium Finishes",
      "es": "MV Agusta Rush Titanio: motor revisado y acabados de primera",
      "it": "MV Agusta Rush Titanio motore rivisto e finiture di pregio",
      "ar": "MV Agusta Rush Titanio: محرك محسّن ولمسات نهائية فاخرة"
    },
    "excerpt": {
      "fr": "L'exclusivité poussée à l'extrême : titane, carbone et puissance brute.",
      "en": "Exclusivity pushed to the extreme: titanium, carbon, and raw power.",
      "es": "Exclusividad llevada al extremo: titanio, carbono y potencia bruta.",
      "it": "Esclusività spinta all'estremo: titanio, carbonio e potenza pura.",
      "ar": "الحصرية في أقصى درجاتها: تيتانيوم وكربون وقوة خام."
    },
    "image": newsNew8,
    "category": "New Bikes",
    "readTime": "3 min",
    "body": {
      "fr": [
        "MV Agusta dévoile la Rush Titanio, une édition encore plus exclusive de son hyper-naked. Comme son nom l'indique, le titane est omniprésent.",
        "Le moteur a été optimisé pour offrir encore plus de caractère, tandis que les suspensions électroniques de dernière génération assurent une tenue de route parfaite.",
        "C'est un chef-d'œuvre de design et d'ingénierie, produit en nombre très limité pour les collectionneurs les plus exigeants."
      ],
      "en": [
        "MV Agusta unveils the Rush Titanio, an even more exclusive edition of its hyper-naked. As the name suggests, titanium is everywhere.",
        "The engine has been optimized to offer even more character, while the latest generation electronic suspension ensures perfect handling.",
        "It's a masterpiece of design and engineering, produced in very limited numbers for the most demanding collectors."
      ],
      "es": [
        "MV Agusta presenta la Rush Titanio, una edición aún más exclusiva de su hyper-naked. Como su nombre indica, el titanio está por todas partes.",
        "El motor se ha optimizado para ofrecer aún más carácter, mientras que la suspensión electrónica de última generación garantiza un manejo perfecto.",
        "Es una obra maestra del diseño y la ingeniería, producida en unidades muy limitadas para los coleccionistas más exigentes."
      ],
      "it": [
        "MV Agusta svela la Rush Titanio, un'edizione ancora più esclusiva della sua hyper-naked. Come suggerisce il nome, il titanio è onnipresente.",
        "Il motore è stato ottimizzato per offrire ancora più carattere, mentre le sospensioni elettroniche di ultima generazione assicurano una tenuta di strada perfetta.",
        "È un capolavoro di design e ingegneria, prodotto in numero limitatissimo per i collezionisti più esigenti."
      ],
      "ar": [
          "تكشف MV Agusta عن Rush Titanio، نسخة أكثر حصرية من دراجتها الهايبر-نيكد. وكما يوحي الاسم، فإن التيتانيوم حاضر في كل مكان.",
          "جرى تحسين المحرك ليقدم شخصية أقوى، بينما تضمن أنظمة التعليق الإلكترونية من الجيل الأحدث ثباتًا مثاليًا على الطريق.",
          "إنها تحفة في التصميم والهندسة، تُنتج بأعداد محدودة جدًا لأكثر هواة الاقتناء تطلبًا."
      ]
    }
  },
{
    "id": "suzuki-goes-retro-with-2026-gsx-8t-and-gsx-8tt",
    "title": {
      "fr": "Suzuki joue la carte rétro avec les GSX-8T et GSX-8TT 2026",
      "en": "Suzuki Goes Retro With 2026 GSX-8T and GSX-8TT",
      "es": "Suzuki se vuelve retro con las GSX-8T y GSX-8TT de 2026",
      "it": "Suzuki torna al retrò con le GSX-8T e GSX-8TT 2026",
      "ar": "سوزوكي تلعب ورقة الرترو مع GSX-8T وGSX-8TT لعام 2026"
    },
    "excerpt": {
      "fr": "Suzuki s'inspire de son passé pour créer deux nouvelles variantes de la GSX-8.",
      "en": "Suzuki draws inspiration from its past to create two new GSX-8 variants.",
      "es": "Suzuki se inspira en su pasado para crear dos nuevas variantes de la GSX-8.",
      "it": "Suzuki si ispira al suo passato per creare due nuove varianti della GSX-8.",
      "ar": "سوزوكي تستلهم من ماضيها لابتكار نسختين جديدتين من GSX-8."
    },
    "image": newsNew9,
    "category": "New Bikes",
    "readTime": "2 min",
    "body": {
      "fr": [
        "Suzuki élargit sa gamme GSX-8 avec les modèles T et TT, arborant des lignes classiques rappelant les années 80.",
        "Sous ce look rétro se cache la technologie moderne du bicylindre de 776 cm3, offrant un équilibre parfait entre performance et facilité.",
        "La version TT est plus orientée 'Track' avec une selle monoplace et des suspensions raffermies, tandis que la T privilégie le style café racer."
      ],
      "en": [
        "Suzuki expands its GSX-8 range with the T and TT models, featuring classic lines reminiscent of the 80s.",
        "Beneath this retro look lies the modern technology of the 776 cc parallel-twin, offering a perfect balance between performance and ease of use.",
        "The TT version is more 'Track' oriented with a single seat and firmer suspension, while the T focuses on cafe racer style."
      ],
      "es": [
        "Suzuki amplía su gama GSX-8 con los modelos T y TT, que presentan líneas clásicas que recuerdan a los años 80.",
        "Bajo este aspecto retro se esconde la tecnología moderna del bicilíndrico de 776 cc, que ofrece un equilibrio perfecto entre prestaciones y facilidad de uso.",
        "La versión TT está más orientada al 'Track' con un asiento individual y suspensiones más firmes, mientras que la T se centra en el estilo café racer."
      ],
      "it": [
        "Suzuki amplia la sua gamma GSX-8 con i modelli T e TT, caratterizzati da linee classiche che ricordano gli anni '80.",
        "Sotto questo look retrò si cela la moderna tecnologia del bicilindrico da 776 cc, che offre un perfetto equilibrio tra prestazioni e facilità d'uso.",
        "La versione TT è più orientata alla pista con sella monoposto e sospensioni più rigide, mentre la T privilegia lo stile café racer."
      ],
      "ar": [
          "توسّع سوزوكي مجموعة GSX-8 بطرازي T وTT بخطوط كلاسيكية تعيد إلى الأذهان ثمانينيات القرن الماضي.",
          "خلف هذا المظهر الرترو تكمن التقنية الحديثة للمحرك الثنائي المتوازي سعة 776 سي سي، الذي يوفر توازنًا مثاليًا بين الأداء وسهولة القيادة.",
          "نسخة TT موجهة أكثر نحو الحلبة بمقعد أحادي وتعليق أكثر صلابة، بينما تفضّل نسخة T أسلوب الكافيه رايسر."
      ]
    }
  },
{
    "id": "triumph-announces-new-trident-800",
    "title": {
      "fr": "Triumph annonce la nouvelle Trident 800",
      "en": "Triumph Announces New Trident 800",
      "es": "Triumph anuncia la nueva Trident 800",
      "it": "Triumph annuncia la nuova Trident 800",
      "ar": "ترايمف تعلن عن Trident 800 الجديدة"
    },
    "excerpt": {
      "fr": "La famille Trident s'agrandit avec une version 800 plus performante et mieux équipée.",
      "en": "The Trident family grows with a more powerful and better-equipped 800 version.",
      "es": "La familia Trident crece con una versión 800 más potente y mejor equipada.",
      "it": "La famiglia Trident cresce con una versione 800 più potente e meglio equipaggiata.",
      "ar": "عائلة Trident تكبر بنسخة 800 أقوى أداءً وأفضل تجهيزًا."
    },
    "image": newsNew10,
    "category": "New Bikes",
    "readTime": "3 min",
    "body": {
      "fr": [
        "Triumph monte en gamme avec la Trident 800. Utilisant une évolution du fameux moteur trois cylindres, elle offre un couple plus généreux et une puissance accrue.",
        "Le design reste fidèle à l'esprit minimaliste et élégant de la Trident 660, mais avec des composants de freinage et de suspension de niveau supérieur.",
        "Elle se positionne comme une alternative sérieuse dans le segment des roadsters de moyenne cylindrée premium."
      ],
      "en": [
        "Triumph moves upmarket with the Trident 800. Using an evolution of the famous three-cylinder engine, it offers more generous torque and increased power.",
        "The design remains faithful to the minimalist and elegant spirit of the Trident 660, but with higher-level braking and suspension components.",
        "It positions itself as a serious alternative in the premium middleweight roadster segment."
      ],
      "es": [
        "Triumph sube de categoría con la Trident 800. Utilizando una evolución del famoso motor de tres cilindros, ofrece un par más generoso y una mayor potencia.",
        "El diseño se mantiene fiel al espíritu minimalista y elegante de la Trident 660, pero con componentes de frenado y suspensión de mayor nivel.",
        "Se posiciona como una alternativa seria en el segmento de las roadster de peso medio premium."
      ],
      "it": [
        "Triumph alza l'asticella con la Trident 800. Utilizzando un'evoluzione del famoso motore a tre cilindri, offre una coppia più generosa e una maggiore potenza.",
        "Il design rimane fedele allo spirito minimalista ed elegante della Trident 660, ma con componenti di frenata e sospensione di livello superiore.",
        "Si posiziona come una seria alternativa nel segmento delle roadster premium di media cilindrata."
      ],
      "ar": [
          "ترتقي ترايمف بمستوى مجموعتها مع Trident 800. تستخدم الدراجة تطويرًا للمحرك ثلاثي الأسطوانات الشهير، فتقدم عزم دوران أسخى وقوة أكبر.",
          "يبقى التصميم وفيًا للروح البسيطة والأنيقة لطراز Trident 660، لكن مع مكونات كبح وتعليق من مستوى أعلى.",
          "تضع نفسها بديلاً جادًا في فئة الرودستر متوسطة السعة الفاخرة."
      ]
    }
  },
{
    "id": "yamaha-nmax-155-tech-max-more-power-with-yecvt-transmission",
    "title": {
      "fr": "Yamaha NMax 155 Tech Max : un atout avec la transmission YECVT",
      "en": "Yamaha NMax 155 Tech Max: More Power with YECVT Transmission",
      "es": "Yamaha NMax 155 Tech Max: un paso adelante con la transmisión YECVT",
      "it": "Yamaha NMax 155 Tech Max, con la trasmissione YECVT ha una marcia in più",
      "ar": "ياماها NMax 155 Tech Max: خطوة إضافية مع ناقل الحركة YECVT"
    },
    "excerpt": {
      "fr": "Yamaha révolutionne son scooter urbain avec une transmission électronique innovante.",
      "en": "Yamaha revolutionizes its urban scooter with an innovative electronic transmission.",
      "es": "Yamaha revoluciona su scooter urbano con una innovadora transmisión electrónica.",
      "it": "Yamaha rivoluziona il suo scooter urbano con un'innovativa trasmissione elettronica.",
      "ar": "ياماها تُحدث ثورة في سكوترها الحضري بناقل حركة إلكتروني مبتكر."
    },
    "image": newsNew11,
    "category": "New Bikes",
    "readTime": "2 min",
    "body": {
      "fr": [
        "Le nouveau Yamaha NMax 155 Tech Max introduit la technologie YECVT (Yamaha Electric Continuously Variable Transmission).",
        "Cette technologie permet de choisir entre plusieurs modes de conduite et offre une fonction 'Downshift' pour des reprises plus vigoureuses.",
        "En plus de son moteur Blue Core Euro5+, le Tech Max dispose d'un écran TFT couleur avec navigation Garmin intégrée."
      ],
      "en": [
        "The new Yamaha NMax 155 Tech Max introduces YECVT (Yamaha Electric Continuously Variable Transmission) technology.",
        "This technology allows riders to choose between different riding modes and offers a 'Downshift' function for more vigorous acceleration.",
        "In addition to its Blue Core Euro5+ engine, the Tech Max features a color TFT screen with integrated Garmin navigation."
      ],
      "es": [
        "La nueva Yamaha NMax 155 Tech Max introduce la tecnología YECVT (Yamaha Electric Continuously Variable Transmission).",
        "Esta tecnología permite elegir entre diferentes modos de conducción y ofrece una función 'Downshift' para una aceleración más vigorosa.",
        "Además de su motor Blue Core Euro5+, la Tech Max cuenta con una pantalla TFT en color con navegación Garmin integrada."
      ],
      "it": [
        "Il nuovo Yamaha NMax 155 Tech Max introduce la tecnologia YECVT (Yamaha Electric Continuously Variable Transmission).",
        "Questa tecnologia permette di scegliere tra diverse modalità di guida e offre una funzione 'Downshift' per riprese più vigorose.",
        "Oltre al motore Blue Core Euro5+, il Tech Max dispone di uno schermo TFT a colori con navigazione Garmin integrata."
      ],
      "ar": [
          "يقدّم ياماها NMax 155 Tech Max الجديد تقنية YECVT (ناقل الحركة الكهربائي متغير السرعات باستمرار من ياماها).",
          "تتيح هذه التقنية الاختيار بين عدة أنماط قيادة وتوفر خاصية 'Downshift' لتسارع أكثر حيوية.",
          "وإضافة إلى محرك Blue Core Euro5+، يتميز Tech Max بشاشة TFT ملونة مع ملاحة Garmin مدمجة."
      ]
    }
  },
{
    "id": "zontes-zt368-g-etc-more-technology-and-comfort-for-2026",
    "title": {
      "fr": "Zontes ZT368-G ETC : plus de technologie et de confort pour 2026",
      "en": "Zontes ZT368-G ETC: More Technology and Comfort for 2026",
      "es": "Zontes ZT368-G ETC: más tecnología y confort para 2026",
      "it": "Zontes ZT368-G ETC, più tecnologia e comfort per il 2026",
      "ar": "Zontes ZT368-G ETC: مزيد من التقنية والراحة لعام 2026"
    },
    "excerpt": {
      "fr": "Le maxi-scooter adventure de Zontes s'offre une mise à jour majeure avec le ride-by-wire.",
      "en": "Zontes' adventure maxi-scooter gets a major update with ride-by-wire.",
      "es": "El maxi-scooter adventure de Zontes recibe una importante actualización con el ride-by-wire.",
      "it": "Il maxi-scooter adventure di Zontes riceve un importante aggiornamento con il ride-by-wire.",
      "ar": "سكوتر المغامرة الكبير من Zontes يحصل على تحديث كبير مع نظام ride-by-wire."
    },
    "image": newsNew12,
    "category": "New Bikes",
    "readTime": "2 min",
    "body": {
      "fr": [
        "Zontes renouvelle son ZT368-G avec la version ETC. La grande nouveauté est l'adoption de l'accélérateur électronique ride-by-wire.",
        "Cette évolution permet l'ajout d'un régulateur de vitesse et d'une gestion du moteur plus fine. Le confort est également amélioré avec une selle et des poignées chauffantes de série.",
        "Le moteur de 368 cm3 reste une référence en termes de puissance pour la catégorie, développant près de 39 ch."
      ],
      "en": [
        "Zontes updates its ZT368-G with the ETC version. The big news is the adoption of ride-by-wire electronic throttle.",
        "This evolution allows the addition of cruise control and finer engine management. Comfort is also improved with heated seat and grips as standard.",
        "The 368 cc engine remains a benchmark in terms of power for the category, developing nearly 39 hp."
      ],
      "es": [
        "Zontes renueva su ZT368-G con la versión ETC. La gran novedad è la adopción del acelerador electrónico ride-by-wire.",
        "Esta evolución permite la incorporación de control de crucero y una gestión del motor más precisa. El confort también mejora con asiento y puños calefactables de serie.",
        "El motor de 368 cc sigue siendo una referencia en cuanto a potencia para la categoría, desarrollando casi 39 CV."
      ],
      "it": [
        "Zontes rinnova il suo ZT368-G con la versione ETC. La grande novità è l'adozione dell'acceleratore elettronico ride-by-wire.",
        "Questa evoluzione permette l'aggiunta del cruise control e di una gestione del motore più fluida. Il comfort è migliorato anche grazie alla sella e alle manopole riscaldate di serie.",
        "Il motore da 368 cc rimane un punto di riferimento in termini di potenza per la categoria, erogando quasi 39 CV."
      ],
      "ar": [
          "تجدّد Zontes طراز ZT368-G بنسخة ETC. الجديد الأبرز هو اعتماد دواسة الوقود الإلكترونية ride-by-wire.",
          "يتيح هذا التطور إضافة مثبت السرعة وإدارة أدق للمحرك. كما تحسّنت الراحة بمقعد ومقابض مدفأة قياسيًا.",
          "يبقى المحرك سعة 368 سي سي مرجعًا في فئته من حيث القوة، إذ يولّد نحو 39 حصانًا."
      ]
    }
  }
];


export type Review = {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  image: string;
  rating: number;
  excerpt: LocalizedString;
  specs: { label: LocalizedString | string; value: LocalizedString | string }[];
  pros: LocalizedBody;
  cons: LocalizedBody;
  videoUrl?: string;
};

export const reviews: Review[] = [
  {
    "id": "yamaha-tenere-700-world-raid-2026",
    "title": {
      "fr": "Yamaha Ténéré 700 World Raid",
      "en": "Yamaha Ténéré 700 World Raid",
      "es": "Yamaha Ténéré 700 World Raid",
      "it": "Yamaha Ténéré 700 World Raid",
      "ar": "ياماها تينيري 700 وورلد رايد"
    },
    "subtitle": {
      "fr": "Conçue pour ceux qui ne suivent pas les routes",
      "en": "Built for those who don’t follow roads",
      "es": "Construida para quienes no siguen caminos",
      "it": "Costruita per chi non segue le strade",
      "ar": "صُنعت لمن لا يتبعون الطرق"
    },
    "image": news5,
    "rating": 4.9,
    "excerpt": {
      "fr": "L'aventure n'attend pas — elle appelle. Découvrez la nouvelle Yamaha Ténéré 700 World Raid 2026.",
      "en": "Adventure isn’t waiting — it’s calling. Meet the new Yamaha Ténéré 700 World Raid 2026.",
      "es": "La aventura no espera, llama. Conoce la nueva Yamaha Ténéré 700 World Raid 2026.",
      "it": "L'avventura non aspetta, chiama. Scopri la nuova Yamaha Ténéré 700 World Raid 2026.",
      "ar": "المغامرة لا تنتظر — إنها تنادي. تعرّف على ياماها تينيري 700 وورلد رايد 2026 الجديدة."
    },
    "specs": [
      {
        "label": {
          "fr": "Marque",
          "en": "Make",
          "es": "Marca",
          "it": "Marca",
          "ar": "العلامة"
        },
        "value": "Yamaha"
      },
      {
        "label": {
          "fr": "Modèle",
          "en": "Model",
          "es": "Modelo",
          "it": "Modello",
          "ar": "الطراز"
        },
        "value": "Ténéré 700 World Raid 2026"
      },
      {
        "label": {
          "fr": "Catégorie",
          "en": "Category",
          "es": "Categoría",
          "it": "Categoria",
          "ar": "الفئة"
        },
        "value": {
          "fr": "Aventure",
          "en": "Adventure",
          "es": "Aventura",
          "it": "Adventure",
          "ar": "مغامرة"
        }
      }
    ],
    "pros": {
      "fr": [
        "Capacité tout-terrain ultime",
        "Fiabilité légendaire"
      ],
      "en": [
        "Ultimate off-road capability",
        "Legendary reliability"
      ],
      "es": [
        "Máxima capacidad fuera de carretera",
        "Fiabilidad legendaria"
      ],
      "it": [
        "Massima capacità fuoristrada",
        "Affidabilità leggendaria"
      ],
      "ar": [
          "قدرة قصوى خارج الطرق",
          "موثوقية أسطورية"
      ]
    },
    "cons": {
      "fr": [
        "Hauteur de selle importante"
      ],
      "en": [
        "Tall seat height"
      ],
      "es": [
        "Altura de asiento elevada"
      ],
      "it": [
        "Altezza sella elevata"
      ],
      "ar": [
          "ارتفاع مقعد كبير"
      ]
    },
    "videoUrl": "https://www.instagram.com/reel/DQ7kRsjjN4W/"
  },
  {
    "id": "bmw-1300-gs-vs-ktm-1390",
    "title": {
      "fr": "BMW 1300 GS vs KTM 1390",
      "en": "BMW 1300 GS vs KTM 1390",
      "es": "BMW 1300 GS vs KTM 1390",
      "it": "BMW 1300 GS vs KTM 1390",
      "ar": "بي إم دبليو 1300 GS مقابل كيه تي إم 1390"
    },
    "subtitle": {
      "fr": "Le duel ultime de l'aventure",
      "en": "The Ultimate Adventure Showdown",
      "es": "El duelo definitivo de aventura",
      "it": "L'ultima sfida adventure",
      "ar": "نزال المغامرة الأكبر"
    },
    "image": reviewFeatured,
    "rating": 4.8,
    "excerpt": {
      "fr": "Le combat pour la suprématie en tout-terrain : Équilibre allemand contre puissance autrichienne.",
      "en": "The battle for off-road supremacy: German balance vs Austrian power.",
      "es": "La batalla por la supremacía fuera de carretera: equilibrio alemán vs. potencia austriaca.",
      "it": "La battaglia per la supremazia fuoristrada: equilibrio tedesco contro potenza austriaca.",
      "ar": "معركة السيادة خارج الطرق: التوازن الألماني في مواجهة القوة النمساوية."
    },
    "specs": [
      {
        "label": {
          "fr": "Moteur BMW",
          "en": "BMW Engine",
          "es": "Motor BMW",
          "it": "Motore BMW",
          "ar": "محرك BMW"
        },
        "value": "1,300 cc Boxer"
      },
      {
        "label": {
          "fr": "Puissance KTM",
          "en": "KTM Power",
          "es": "Potencia KTM",
          "it": "Potenza KTM",
          "ar": "قوة KTM"
        },
        "value": "173 HP"
      },
      {
        "label": {
          "fr": "Focus",
          "en": "Focus",
          "es": "Enfoque",
          "it": "Focus",
          "ar": "التركيز"
        },
        "value": {
          "fr": "Tout-terrain & Confort",
          "en": "Off-road & Comfort",
          "es": "Off-road y Confort",
          "it": "Off-road e Comfort",
          "ar": "الطرق الوعرة والراحة"
        }
      }
    ],
    "pros": {
      "fr": [
        "Confort longue distance (BMW)",
        "Puissance extrême (KTM)",
        "Technologie de pointe"
      ],
      "en": [
        "Comfortable for long distances (BMW)",
        "Extreme power and adrenaline (KTM)",
        "Top tier technology"
      ],
      "es": [
        "Confort para largas distancias (BMW)",
        "Potencia extrema y adrenalina (KTM)",
        "Tecnología de primer nivel"
      ],
      "it": [
        "Comfort per lunghe distanze (BMW)",
        "Potenza estrema e adrenalina (KTM)",
        "Tecnologia di alto livello"
      ],
      "ar": [
          "راحة للمسافات الطويلة (BMW)",
          "قوة وأدرينالين بلا حدود (KTM)",
          "تقنية من الطراز الأول"
      ]
    },
    "cons": {
      "fr": [
        "Très agressive (KTM)",
        "Lourde pour certains (BMW)"
      ],
      "en": [
        "Very aggressive (KTM)",
        "Heavy for some (BMW)"
      ],
      "es": [
        "Muy agresiva (KTM)",
        "Pesada para algunos (BMW)"
      ],
      "it": [
        "Molto aggressiva (KTM)",
        "Pesante per alcuni (BMW)"
      ],
      "ar": [
          "عدوانية جدًا (KTM)",
          "ثقيلة بالنسبة للبعض (BMW)"
      ]
    },
    "videoUrl": "https://www.instagram.com/reel/DXZwsUlDDvP/"
  },
  {
    "id": "comfort-vs-adrenaline",
    "title": {
      "fr": "Confort vs Adrénaline",
      "en": "Comfort vs Adrenaline",
      "es": "Confort vs Adrenalina",
      "it": "Comfort vs Adrenalina",
      "ar": "الراحة أم الأدرينالين"
    },
    "subtitle": {
      "fr": "Choisir votre prochaine aventure",
      "en": "Choosing your next adventure",
      "es": "Eligiendo tu próxima aventura",
      "it": "Scegliere la tua prossima avventura",
      "ar": "اختيار مغامرتك القادمة"
    },
    "image": news1,
    "rating": 4.5,
    "excerpt": {
      "fr": "Certains cherchent le confort pour les longues routes... d'autres cherchent l'adrénaline pure. Que choisirez-vous ?",
      "en": "Some look for comfort for long roads... others look for pure adrenaline. What will you choose?",
      "es": "Algunos buscan confort para rutas largas... otros buscan adrenalina pura. ¿Qué elegirás?",
      "it": "Alcuni cercano il comfort per le lunghe strade... altri cercano pura adrenalina. Cosa sceglierai?",
      "ar": "البعض يبحث عن الراحة للطرق الطويلة... والبعض الآخر عن الأدرينالين الخالص. فماذا ستختار؟"
    },
    "specs": [
      {
        "label": {
          "fr": "Type",
          "en": "Type",
          "es": "Tipo",
          "it": "Tipo",
          "ar": "النوع"
        },
        "value": {
          "fr": "Touring vs Sport",
          "en": "Touring vs Sport",
          "es": "Touring vs Sport",
          "it": "Touring vs Sport",
          "ar": "تورينغ أم رياضية"
        }
      },
      {
        "label": {
          "fr": "Objectif",
          "en": "Goal",
          "es": "Objetivo",
          "it": "Obiettivo",
          "ar": "الهدف"
        },
        "value": {
          "fr": "Confort / Frissons",
          "en": "Comfort / Thrills",
          "es": "Confort / Emociones",
          "it": "Comfort / Emozioni",
          "ar": "راحة / إثارة"
        }
      }
    ],
    "pros": {
      "fr": [
        "Confort longue distance",
        "Adrénaline garantie"
      ],
      "en": [
        "Long distance comfort",
        "Heart-pounding adrenaline"
      ],
      "es": [
        "Confort para largas distancias",
        "Adrenalina palpitante"
      ],
      "it": [
        "Comfort per lunghe distanze",
        "Adrenalina da batticuore"
      ],
      "ar": [
          "راحة للمسافات الطويلة",
          "أدرينالين يسرّع نبض القلب"
      ]
    },
    "cons": {
      "fr": [
        "Difficile de n'en choisir qu'une"
      ],
      "en": [
        "Hard to choose just one"
      ],
      "es": [
        "Difícil elegir solo una"
      ],
      "it": [
        "Difficile sceglierne solo una"
      ],
      "ar": [
          "من الصعب اختيار واحدة فقط"
      ]
    },
    "videoUrl": "https://www.instagram.com/reel/DW4VoiqjUce/"
  },
  {
    "id": "bmw-f450-gs",
    "title": {
      "fr": "BMW F 450 GS",
      "en": "BMW F 450 GS",
      "es": "BMW F 450 GS",
      "it": "BMW F 450 GS",
      "ar": "بي إم دبليو F 450 GS"
    },
    "subtitle": {
      "fr": "Le nouveau 'Monstre' du milieu de gamme",
      "en": "Meet the new “Monster” of the mid-range",
      "es": "Conoce al nuevo “Monstruo” de la gama media",
      "it": "Incontra il nuovo “Mostro” della fascia media",
      "ar": "تعرّف على «وحش» الفئة المتوسطة الجديد"
    },
    "image": news2,
    "rating": 4.7,
    "excerpt": {
      "fr": "Découvrez le nouveau monstre du milieu de gamme : la BMW F 450 GS. Poids : 175 kg, Puissance : 48 ch.",
      "en": "Meet the new “Monster” of the mid-range: The BMW F450 GS. Weight: 175 kg, Power: 48 HP.",
      "es": "Conoce al nuevo “Monstruo” de la gama media: La BMW F450 GS. Peso: 175 kg, Potencia: 48 HP.",
      "it": "Incontra il nuovo “Mostro” della fascia media: La BMW F450 GS. Peso: 175 kg, Potenza: 48 HP.",
      "ar": "تعرّف على وحش الفئة المتوسطة الجديد: BMW F 450 GS. الوزن: 175 كغم، القوة: 48 حصانًا."
    },
    "specs": [
      {
        "label": {
          "fr": "Poids",
          "en": "Weight",
          "es": "Peso",
          "it": "Peso",
          "ar": "الوزن"
        },
        "value": "175 kg"
      },
      {
        "label": {
          "fr": "Puissance",
          "en": "Power",
          "es": "Potencia",
          "it": "Potenza",
          "ar": "القوة"
        },
        "value": "48 HP"
      },
      {
        "label": {
          "fr": "Embrayage",
          "en": "Clutch",
          "es": "Embrague",
          "it": "Frizione",
          "ar": "القابض"
        },
        "value": "Easy Ride (Semi-Auto)"
      }
    ],
    "pros": {
      "fr": [
        "Légère (175 kg)",
        "Accessible (48 ch)",
        "Embrayage semi-auto innovant"
      ],
      "en": [
        "Lightweight at 175 kg",
        "Accessible 48 HP",
        "Innovative Semi-Auto clutch"
      ],
      "es": [
        "Ligera con 175 kg",
        "Accesible 48 HP",
        "Innovador embrague semiautomático"
      ],
      "it": [
        "Leggera a 175 kg",
        "Accessibile 48 CV",
        "Innovativa frizione semi-automatica"
      ],
      "ar": [
          "خفيفة بوزن 175 كغم",
          "سهلة بقوة 48 حصانًا",
          "قابض نصف أوتوماتيكي مبتكر"
      ]
    },
    "cons": {
      "fr": [
        "Manque de puissance sur autoroute"
      ],
      "en": [
        "Less power for highway cruising"
      ],
      "es": [
        "Menos potencia para crucero por autopista"
      ],
      "it": [
        "Meno potenza per la crociera in autostrada"
      ],
      "ar": [
          "قوة أقل للسير على الطرق السريعة"
      ]
    },
    "videoUrl": "https://www.instagram.com/reel/DWes6MajSim/"
  },
  {
    "id": "bmw-f450-gs-first-impressions",
    "title": {
      "fr": "Impressions sur la BMW F 450 GS",
      "en": "BMW F 450 GS Impressions",
      "es": "Impresiones de la BMW F 450 GS",
      "it": "Impressioni sulla BMW F 450 GS",
      "ar": "انطباعات عن BMW F 450 GS"
    },
    "subtitle": {
      "fr": "L'aventure pure à chaque changement de vitesse",
      "en": "Pure adventure in every shift",
      "es": "Pura aventura en cada cambio",
      "it": "Pura avventura in ogni marcia",
      "ar": "مغامرة خالصة مع كل تغيير للسرعة"
    },
    "image": news3,
    "rating": 4.6,
    "excerpt": {
      "fr": "La BMW F 450 GS n'est pas seulement un nouveau modèle... c'est un nouveau rythme pour chaque motard.",
      "en": "The BMW F 450 GS isn’t just a new model… it’s a new rhythm for every new rider.",
      "es": "La BMW F 450 GS no es solo un nuevo modelo... es un nuevo ritmo para cada nuevo motociclista.",
      "it": "La BMW F 450 GS non è solo un nuovo modello... è un nuovo ritmo per ogni nuovo pilota.",
      "ar": "BMW F 450 GS ليست مجرد طراز جديد... إنها إيقاع جديد لكل دراج جديد."
    },
    "specs": [
      {
        "label": {
          "fr": "Focus",
          "en": "Focus",
          "es": "Enfoque",
          "it": "Focus",
          "ar": "التركيز"
        },
        "value": {
          "fr": "Nouveaux motards",
          "en": "New Riders",
          "es": "Nuevos pilotos",
          "it": "Nuovi piloti",
          "ar": "الدراجون الجدد"
        }
      },
      {
        "label": {
          "fr": "Maniabilité",
          "en": "Handling",
          "es": "Manejo",
          "it": "Maneggevolezza",
          "ar": "الرشاقة"
        },
        "value": {
          "fr": "Légère",
          "en": "Lightweight",
          "es": "Ligera",
          "it": "Leggera",
          "ar": "خفيفة"
        }
      },
      {
        "label": {
          "fr": "Contrôle",
          "en": "Control",
          "es": "Control",
          "it": "Controllo",
          "ar": "التحكم"
        },
        "value": {
          "fr": "Réel contrôle",
          "en": "Real Control",
          "es": "Control real",
          "it": "Controllo reale",
          "ar": "تحكم حقيقي"
        }
      }
    ],
    "pros": {
      "fr": [
        "Idéale pour débutants",
        "Maniabilité vive"
      ],
      "en": [
        "Great for new riders",
        "Nimble handling"
      ],
      "es": [
        "Ideal para nuevos pilotos",
        "Manejo ágil"
      ],
      "it": [
        "Ottima per i nuovi piloti",
        "Manovrabilità agile"
      ],
      "ar": [
          "مثالية للمبتدئين",
          "رشاقة عالية"
      ]
    },
    "cons": {
      "fr": [
        "On peut s'en lasser rapidement"
      ],
      "en": [
        "Might outgrow quickly"
      ],
      "es": [
        "Podría quedarse corta pronto"
      ],
      "it": [
        "Potrebbe diventare stretta velocemente"
      ],
      "ar": [
          "قد تصبح صغيرة على سائقها سريعًا"
      ]
    },
    "videoUrl": "https://www.instagram.com/reel/DRDKvesDaF_/"
  },
  {
    "id": "suzuki-sv7gx-vs-yamaha-tracer-7",
    "title": {
      "fr": "Suzuki SV7GX vs Yamaha Tracer 7",
      "en": "Suzuki SV7GX vs Yamaha Tracer 7",
      "es": "Suzuki SV7GX vs Yamaha Tracer 7",
      "it": "Suzuki SV7GX vs Yamaha Tracer 7",
      "ar": "سوزوكي SV7GX مقابل ياماها تريسر 7"
    },
    "subtitle": {
      "fr": "La bataille des moyennes cylindrées",
      "en": "The Middleweight Battle",
      "es": "La batalla de peso medio",
      "it": "La battaglia delle medie cilindrate",
      "ar": "معركة الفئة المتوسطة"
    },
    "image": news4,
    "rating": 4.8,
    "excerpt": {
      "fr": "La toute nouvelle Suzuki SV7GX aux lignes agressives affronte la Yamaha Tracer 7.",
      "en": "The all-new Suzuki SV7GX with aggressive lines and agile handling faces off against the Yamaha Tracer 7.",
      "es": "La nueva Suzuki SV7GX con líneas agresivas y manejo ágil se enfrenta a la Yamaha Tracer 7.",
      "it": "La nuovissima Suzuki SV7GX dalle linee aggressive e dalla manovrabilità agile sfida la Yamaha Tracer 7.",
      "ar": "سوزوكي SV7GX الجديدة كليًا بخطوطها الجريئة تواجه ياماها تريسر 7."
    },
    "specs": [
      {
        "label": "Suzuki",
        "value": "SV7GX"
      },
      {
        "label": "Yamaha",
        "value": "Tracer 7"
      },
      {
        "label": {
          "fr": "Catégorie",
          "en": "Category",
          "es": "Categoría",
          "it": "Categoria",
          "ar": "الفئة"
        },
        "value": {
          "fr": "Moyenne cylindrée",
          "en": "Middleweight",
          "es": "Peso medio",
          "it": "Media cilindrata",
          "ar": "الفئة المتوسطة"
        }
      }
    ],
    "pros": {
      "fr": [
        "Lignes agressives (Suzuki)",
        "Maniabilité agile",
        "Fiabilité prouvée (Yamaha)"
      ],
      "en": [
        "Aggressive lines (Suzuki)",
        "Agile handling",
        "Proven reliability (Yamaha)"
      ],
      "es": [
        "Líneas agresivas (Suzuki)",
        "Manejo ágil",
        "Fiabilidad probada (Yamaha)"
      ],
      "it": [
        "Linee aggressive (Suzuki)",
        "Manovrabilità agile",
        "Affidabilità comprovata (Yamaha)"
      ],
      "ar": [
          "خطوط جريئة (سوزوكي)",
          "رشاقة في القيادة",
          "موثوقية مثبتة (ياماها)"
      ]
    },
    "cons": {
      "fr": [
        "Choix difficile entre les deux"
      ],
      "en": [
        "Tough choice between the two"
      ],
      "es": [
        "Elección difícil entre las dos"
      ],
      "it": [
        "Scelta difficile tra le due"
      ],
      "ar": [
          "اختيار صعب بين الاثنتين"
      ]
    },
    "videoUrl": "https://www.instagram.com/reel/DRAsTIyjB74/"
  },
  {
    "id": "2025-husqvarna-vitpilen-801-md-ride-review",
    "title": {
      "fr": "Essai Husqvarna Vitpilen 801 2025",
      "en": "2025 Husqvarna Vitpilen 801: MD Ride Review",
      "es": "Prueba Husqvarna Vitpilen 801 2025",
      "it": "Recensione Husqvarna Vitpilen 801 2025",
      "ar": "تجربة هوسكفارنا فيتبيلين 801 موديل 2025"
    },
    "subtitle": {
      "fr": "Le style scandinave rencontre la puissance autrichienne",
      "en": "Scandinavian styling meets Austrian power",
      "es": "El estilo escandinavo se une a la potencia austriaca",
      "it": "Lo stile scandinavo incontra la potenza austriaca",
      "ar": "الأناقة الإسكندنافية تلتقي بالقوة النمساوية"
    },
    "image": newsNew1,
    "rating": 4.8,
    "excerpt": {
      "fr": "La nouvelle Vitpilen 801 propose un design moins polarisant et des performances impressionnantes.",
      "en": "The new Vitpilen 801 offers a less polarizing design and impressive performance.",
      "es": "La nueva Vitpilen 801 ofrece un diseño menos polarizante y unas prestaciones impresionantes.",
      "it": "La nuova Vitpilen 801 offre un design meno polarizzante e prestazioni impressionanti.",
      "ar": "فيتبيلين 801 الجديدة تقدم تصميمًا أقل إثارة للجدل وأداءً مبهرًا."
    },
    "specs": [
      {
        "label": { "fr": "Moteur", "en": "Engine", "es": "Motor", "it": "Motore",
        "ar": "المحرك"
    },
        "value": "799 cc Parallel-Twin"
      },
      {
        "label": { "fr": "Puissance", "en": "Power", "es": "Potencia", "it": "Potenza",
        "ar": "القوة"
    },
        "value": "105 HP"
      },
      {
        "label": { "fr": "Poids", "en": "Weight", "es": "Peso", "it": "Peso",
        "ar": "الوزن"
    },
        "value": "180 kg (dry)"
      }
    ],
    "pros": {
      "fr": [
        "Moteur performant et souple",
        "Châssis très bien équilibré",
        "Suspensions réglables de qualité"
      ],
      "en": [
        "Potent and smooth engine",
        "Extremely well-balanced chassis",
        "Quality adjustable suspension"
      ],
      "es": [
        "Motor potente y suave",
        "Chasis muy bien equilibrado",
        "Suspensiones ajustables de calidad"
      ],
      "it": [
        "Motore potente e fluido",
        "Telaio estremamente ben bilanciato",
        "Sospensioni regolabili di qualità"
      ],
      "ar": [
          "محرك قوي وسلس",
          "هيكل متوازن للغاية",
          "تعليق قابل للضبط عالي الجودة"
      ]
    },
    "cons": {
      "fr": [
        "Certaines fonctions électroniques sont payantes après l'essai",
        "Pneus d'origine perfectibles en conduite sportive"
      ],
      "en": [
        "Some electronic features require payment after trial period",
        "Stock tires could be better for aggressive riding"
      ],
      "es": [
        "Algunas funciones electrónicas son de pago tras el periodo de prueba",
        "Los neumáticos de serie podrían ser mejores para una conducción agresiva"
      ],
      "it": [
        "Alcune funzioni elettroniche sono a pagamento dopo il periodo di prova",
        "Gli pneumatici di serie potrebbero essere migliori per la guida sportiva"
      ],
      "ar": [
          "بعض الوظائف الإلكترونية مدفوعة بعد فترة التجربة",
          "الإطارات الأصلية يمكن أن تكون أفضل للقيادة الرياضية"
      ]
    },
    "videoUrl": "https://www.youtube.com/watch?v=placeholder"
  }
];

export const articleBody = (a: Article, lang: string): string[] => getLocalized(a.body, lang);

export type Video = {
  id: string;
  title: string;
  thumb: string;
  duration: string;
  category: "Reviews" | "Rides" | "Shorts";
  views: string;
};

export const videos: Video[] = [
  { id: "v1", title: "Ducati Panigale V4 — Track Test at Mugello", thumb: news1, duration: "12:34", category: "Reviews", views: "1.2M" },
  { id: "v2", title: "Zero SR/X First Ride: Silent Fury", thumb: news2, duration: "08:21", category: "Reviews", views: "842K" },
  { id: "v3", title: "MotoGP Behind The Scenes — Mugello", thumb: news3, duration: "15:02", category: "Rides", views: "2.1M" },
  { id: "v4", title: "Sunday Café Racer Cruise", thumb: news4, duration: "06:48", category: "Rides", views: "421K" },
  { id: "v5", title: "Crossing the Sahara on a GS", thumb: news5, duration: "22:10", category: "Rides", views: "1.8M" },
  { id: "v6", title: "60 Seconds: ECE 22.07 Helmets", thumb: news6, duration: "00:58", category: "Shorts", views: "318K" },
  { id: "v7", title: "Blackline 1800 Sound Check", thumb: reviewFeatured, duration: "01:12", category: "Shorts", views: "204K" },
  { id: "v8", title: "Cornering Masterclass", thumb: news3, duration: "18:45", category: "Reviews", views: "967K" },
];
