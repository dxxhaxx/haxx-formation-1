// Ton contenu est ICI (côté serveur). Les modules premium ne sont envoyés qu'aux comptes avec licence complète.
// premium:false = gratuit, premium:true = licence complète. video = identifiant YouTube (optionnel).
// Ne change jamais l'id d'une leçon une fois que des élèves ont commencé (leur progression en dépend).
// Les textes sont des modèles entre accents graves (`...`) : n'y écris pas d'accent grave ni de ${ }.
const T = "[Contenu de la leçon]";

export const MODULES = [
  { id: "m1", title: "Introduction à la réparation iPhone", premium: false, lessons: [
    { id: "m1-1", title: "Le métier de réparateur iPhone", text: T, video: "" },
    { id: "m1-2", title: "Les bases de la réparation", text: T, video: "" },
    { id: "m1-3", title: "Comment fonctionne une activité de réparation", text: T, video: "" } ] },

  // ===================== MODULE 02 =====================
  { id: "m2", title: "Les générations d’iPhone : de l’iPhone 7 aux modèles récents", premium: true, lessons: [
    { id: "m2-1", title: "L’évolution des iPhone", video: "", text: `Objectif du module : connaître les différentes générations, comprendre leurs évolutions et savoir identifier précisément un appareil avant une réparation.

Apple fait évoluer régulièrement ses appareils. Les changements ne concernent pas uniquement l'apparence : ils touchent également les composants internes, les technologies d'affichage, les connecteurs et les systèmes de sécurité.

Les grandes générations à connaître :

• iPhone 7 et 7 Plus.
• iPhone 8 et 8 Plus.
• iPhone X, XR, XS et XS Max.
• iPhone 11, 11 Pro et 11 Pro Max.
• iPhone 12, 12 mini, 12 Pro et 12 Pro Max.
• iPhone 13, 13 mini, 13 Pro et 13 Pro Max.
• iPhone 14, 14 Plus, 14 Pro et 14 Pro Max.
• iPhone 15, 15 Plus, 15 Pro et 15 Pro Max.
• iPhone 16 et ses différentes versions.
• Générations commercialisées après l'iPhone 16.

Chaque modèle doit être étudié individuellement. Les caractéristiques d'une version standard ne sont pas automatiquement celles d'une version Pro.` },
    { id: "m2-2", title: "Les grandes évolutions techniques", video: "", text: `L'arrivée du bouton principal remplacé par Face ID

L'iPhone 7 possède encore un bouton principal avec Touch ID. À partir de l'iPhone X, Apple adopte un écran occupant davantage la face avant et introduit Face ID sur cette gamme.

Cela modifie notamment l'organisation des composants situés en haut de l'appareil.

L'évolution des écrans

Les technologies LCD et OLED coexistent sur plusieurs générations.

Exemples :
• iPhone 7 : LCD.
• iPhone 8 : LCD.
• iPhone X : OLED.
• iPhone XR : LCD.
• iPhone 11 : LCD.
• iPhone 11 Pro : OLED.
• iPhone 12 : OLED.

Il est indispensable de consulter les caractéristiques exactes du modèle avant de choisir une pièce.

L'évolution des connecteurs

Les iPhone 7 à 14 utilisent le connecteur Lightning.

À partir de la gamme iPhone 15, Apple adopte l'USB-C.

Cette évolution implique des différences de conception et de composants.` },
    { id: "m2-3", title: "Identifier un modèle exactement", video: "", text: `Il ne suffit pas de connaître le nom commercial.

Un réparateur doit relever :
• Le nom de l'appareil.
• Son numéro de modèle.
• Sa version.
• Sa capacité de stockage si elle est utile à l'identification.
• Les informations nécessaires à la commande des pièces.

Sur un appareil fonctionnel, les informations se trouvent généralement dans Réglages > Général > Informations.

Le numéro de modèle doit être vérifié avec une documentation fiable.` },
    { id: "m2-4", title: "Comprendre les différences entre les versions", video: "", text: `Les versions Plus et Pro Max possèdent généralement des dimensions différentes des modèles standard.

Les versions Pro peuvent également intégrer des systèmes de caméra et des caractéristiques d'affichage différents.

Un réparateur doit donc éviter les commandes approximatives.

Exemple : un écran d'iPhone 14 Pro ne doit pas être commandé pour un iPhone 14 simplement parce que les deux appareils appartiennent à la même génération.` },
    { id: "m2-5", title: "Construire une base de données des modèles", video: "", text: `Pour travailler efficacement, il est recommandé de créer un tableau de référence.

Exemple de fiche pour un modèle :
• Modèle : iPhone 13
• Version : Standard
• Écran : OLED
• Connecteur : Lightning
• Caméras arrière : plusieurs modules
• Identification : référence exacte
• Pièces nécessaires : à vérifier auprès du fournisseur

Cette base de données doit être mise à jour lorsque de nouveaux modèles apparaissent.` },
    { id: "m2-6", title: "Exercice et quiz", video: "", text: `EXERCICE

Un client possède un iPhone 13 Pro Max et souhaite remplacer son écran.

1. Pourquoi le modèle exact est-il indispensable ?
2. Peut-on commander un écran d'iPhone 13 Pro ?
3. Quelles informations faut-il demander au fournisseur ?

Correction :
1. Les dimensions, les nappes et les caractéristiques peuvent différer.
2. Non, il faut une pièce spécifiquement compatible avec l'iPhone 13 Pro Max.
3. La référence, la technologie, les caractéristiques, la qualité, la garantie et la compatibilité exacte.

QUIZ

1. Quel connecteur équipe la gamme iPhone 15 ?
2. L'iPhone XR possède-t-il un écran OLED ?
3. Pourquoi les versions Pro Max nécessitent-elles une vérification particulière ?
4. Où trouver les informations du modèle sur un iPhone fonctionnel ?
5. Peut-on se fier uniquement à l'apparence d'un téléphone pour commander une pièce ?

Réponses : USB-C ; non ; dimensions et composants différents ; Réglages > Général > Informations ; non.` } ] },

  // ===================== MODULE 03 =====================
  { id: "m3", title: "Les composants internes d’un iPhone", premium: true, lessons: [
    { id: "m3-1", title: "L’architecture générale", video: "", text: `Objectif du module : comprendre l'architecture interne et le rôle de chaque composant.

Un iPhone est un ensemble de composants qui communiquent entre eux.

On retrouve principalement :

• La carte mère.
• La batterie.
• L'écran.
• Les caméras.
• Les haut-parleurs.
• Les microphones.
• Les antennes.
• Les boutons.
• Les différents capteurs.
• Les connecteurs et nappes.

Chaque élément possède une fonction précise.

Une panne peut affecter un seul composant ou plusieurs fonctions simultanément.` },
    { id: "m3-2", title: "La carte mère", video: "", text: `La carte mère est le circuit électronique central.

Elle accueille notamment :
• Le processeur.
• Les circuits de gestion de l'alimentation.
• Les circuits de communication.
• Les contrôleurs.
• Les composants de stockage selon l'architecture de l'appareil.

Le processeur exécute les instructions du système et des applications.

La mémoire vive permet de conserver temporairement les données nécessaires aux tâches en cours.

Le stockage conserve les données de l'utilisateur et les fichiers du système.

La carte mère est particulièrement complexe. Un défaut électronique peut entraîner des problèmes de démarrage, de charge, de communication ou de fonctionnement général.` },
    { id: "m3-3", title: "Les nappes et connecteurs", video: "", text: `Une nappe est un circuit souple qui relie différents composants.

Elle permet notamment de transmettre des informations ou de distribuer des signaux électriques.

Une nappe endommagée peut entraîner :
• Une fonction absente.
• Un fonctionnement intermittent.
• Une mauvaise communication entre composants.

Les connecteurs doivent être considérés comme des éléments fragiles. Toute intervention nécessite une méthode adaptée au modèle.` },
    { id: "m3-4", title: "Les capteurs", video: "", text: `Les iPhone intègrent plusieurs capteurs :

• Capteur de proximité.
• Capteur de luminosité ambiante.
• Accéléromètre.
• Gyroscope.
• Magnétomètre.
• Éléments du système TrueDepth selon le modèle.

Ils permettent au téléphone d'adapter son comportement à son environnement.

Par exemple, le capteur de proximité participe à l'extinction de l'écran lorsque l'appareil est porté à l'oreille pendant un appel.` },
    { id: "m3-5", title: "Les caméras et composants audio", video: "", text: `Les caméras peuvent intégrer des fonctions de mise au point, de stabilisation et de traitement d'image.

Les composants audio comprennent notamment les microphones, les haut-parleurs et l'écouteur interne.

Une panne audio peut avoir plusieurs origines. Il faut donc distinguer un défaut matériel d'un problème logiciel ou de configuration.` },
    { id: "m3-6", title: "Les composants biométriques", video: "", text: `Touch ID utilise un capteur d'empreintes digitales.

Face ID utilise le système TrueDepth.

Ces composants sont associés à des mécanismes de sécurité Apple. Certaines opérations de remplacement ou de transfert peuvent être limitées par des associations matérielles et logicielles.

Il ne faut jamais promettre la récupération d'une fonction biométrique sans avoir vérifié les possibilités propres au modèle.` },
    { id: "m3-7", title: "Exercice et quiz", video: "", text: `EXERCICE

Un iPhone fonctionne, mais le capteur de proximité ne semble plus réagir.

1. Quelle fonction peut être affectée ?
2. Le problème vient-il obligatoirement de l'écran ?
3. Pourquoi faut-il examiner les composants associés ?

Correction : l'extinction de l'écran pendant un appel peut être affectée ; non ; plusieurs éléments peuvent participer à cette fonction.

QUIZ

1. Quel est le rôle de la carte mère ?
2. À quoi sert une nappe ?
3. Quel capteur intervient pendant un appel ?
4. Quelle différence existe entre Touch ID et Face ID ?
5. Pourquoi une panne électronique peut-elle affecter plusieurs fonctions ?

Réponses : circuit central ; connexion entre composants ; proximité ; empreinte digitale et reconnaissance faciale ; les fonctions partagent des circuits et connexions.` } ] },

  // ===================== MODULE 04 =====================
  { id: "m4", title: "Le matériel et les équipements du réparateur", premium: true, lessons: [
    { id: "m4-1", title: "Organiser son espace de travail", video: "", text: `Objectif du module : connaître les équipements d'un atelier et savoir choisir du matériel adapté à son niveau.

Un atelier doit permettre de travailler dans de bonnes conditions.

Il faut prévoir :
• Une surface stable.
• Un éclairage suffisant.
• Un espace de rangement.
• Une protection adaptée contre l'électricité statique.
• Des compartiments pour les petites pièces.
• Un espace de stockage sécurisé pour les appareils clients.

Un espace désorganisé augmente le risque de perte de pièces et d'erreurs.` },
    { id: "m4-2", title: "Les outils de base", video: "", text: `Les outils utilisés en réparation mobile appartiennent à plusieurs familles.

Outils de vissage : adaptés aux différents types de vis présents dans les appareils.

Outils de manipulation : utilisés pour tenir et organiser les composants.

Outils de séparation : conçus pour les opérations d'ouverture compatibles avec le modèle.

Outils de contrôle : permettent d'effectuer des vérifications électriques ou fonctionnelles.

Il faut utiliser des outils de qualité adaptée et respecter les recommandations de sécurité.` },
    { id: "m4-3", title: "Les équipements de diagnostic", video: "", text: `Un atelier peut disposer de différents équipements :

• Multimètre.
• Alimentation de laboratoire.
• Équipement de test d'écran.
• Équipement de test de batterie.
• Ordinateur de diagnostic.
• Matériel de contrôle des fonctions.

Ces outils n'ont pas tous les mêmes objectifs.

Un multimètre permet notamment de mesurer certaines grandeurs électriques. Il ne permet toutefois pas, à lui seul, d'identifier toutes les pannes d'un iPhone.` },
    { id: "m4-4", title: "Les équipements avancés", video: "", text: `Certaines réparations électroniques nécessitent des équipements spécialisés.

On peut notamment rencontrer :
• Stations de microsoudure.
• Microscope électronique ou optique.
• Équipements de diagnostic avancé.
• Outils de programmation compatibles avec certaines pièces.

Ces équipements demandent une formation spécifique. Leur présence dans un atelier ne signifie pas que toutes les opérations peuvent être réalisées sans expérience.` },
    { id: "m4-5", title: "Entretenir son matériel", video: "", text: `Les outils doivent être inspectés régulièrement.

Il faut vérifier :
• Leur état général.
• Leur propreté.
• Leur fonctionnement.
• L'absence de détérioration.
• Leur rangement après utilisation.

Un outil endommagé doit être remplacé plutôt que conservé par économie.` },
    { id: "m4-6", title: "Exercice et quiz", video: "", text: `EXERCICE

Tu dois organiser un petit atelier spécialisé iPhone.

Classe les éléments suivants : multimètre, rangement de vis, éclairage, microscope, outils de manipulation.

Correction :
• Diagnostic : multimètre.
• Organisation : rangement de vis.
• Environnement : éclairage.
• Équipement avancé : microscope.
• Manipulation : outils de manipulation.

QUIZ

1. Pourquoi organiser son atelier ?
2. À quoi sert un multimètre ?
3. Le microscope est-il un équipement de base obligatoire ?
4. Pourquoi faut-il contrôler ses outils ?
5. Quel est le rôle de la protection contre l'électricité statique ?

Réponses : éviter les erreurs ; mesurer des grandeurs électriques ; non ; éviter les défaillances et accidents ; limiter les risques de décharges électrostatiques.` } ] },

  // ===================== MODULE 05 =====================
  { id: "m5", title: "Acheter des iPhone à réparer", premium: true, lessons: [
    { id: "m5-1", title: "Comprendre le principe", video: "", text: `Objectif du module : apprendre à évaluer un appareil d'occasion ou endommagé avant de l'acheter.

Acheter un iPhone endommagé peut être intéressant si son état est correctement évalué.

Cependant, un prix d'achat faible ne signifie pas automatiquement une bonne affaire.

Il faut connaître :
• Le modèle exact.
• L'état extérieur.
• Les fonctions encore opérationnelles.
• Les réparations nécessaires.
• Le coût des pièces.
• Les risques techniques.
• La valeur de revente réaliste.` },
    { id: "m5-2", title: "Les défauts à rechercher", video: "", text: `Les défauts peuvent être classés en plusieurs catégories.

Défauts visuels :
• Vitre fissurée.
• Châssis déformé.
• Lentilles endommagées.
• Traces de choc.

Défauts fonctionnels :
• Tactile défaillant.
• Caméra inutilisable.
• Son absent.
• Problème de charge.

Défauts électroniques :
• Démarrage impossible.
• Redémarrages répétés.
• Problème de communication.
• Défaillance de carte mère.

Les défauts électroniques peuvent être particulièrement difficiles à évaluer sans diagnostic approfondi.` },
    { id: "m5-3", title: "Vérifier le statut de l’appareil", video: "", text: `Avant tout achat, il faut s'assurer que le vendeur est légitime et que l'appareil peut être utilisé.

Points importants :
• Vérifier que le vendeur est bien propriétaire ou autorisé à vendre l'appareil.
• Vérifier que le verrouillage d'activation ne bloque pas son utilisation.
• Vérifier l'absence de restriction connue empêchant l'utilisation.
• Demander une preuve d'achat lorsque cela est possible.
• Établir une preuve écrite de la transaction.

Un appareil verrouillé par le compte d'un ancien propriétaire ne doit pas être acheté en supposant qu'il sera possible de contourner ce verrouillage.` },
    { id: "m5-4", title: "Calculer le coût total", video: "", text: `Le coût réel ne se limite pas au prix d'achat.

Il comprend :

• Le prix du téléphone.
• Le prix des pièces.
• Les frais de livraison.
• Les consommables.
• Les éventuels frais de diagnostic.
• Le temps consacré au travail.
• Les coûts liés à la vente.

Exemple fictif :
• Achat de l'iPhone : 50 €
• Écran compatible : 30 €
• Livraison : 5 €
• Consommables : 3 €
• Coût total : 88 €

Si le téléphone est vendu 130 €, la différence est de 42 € avant les autres frais éventuels et les obligations applicables.` },
    { id: "m5-5", title: "Savoir refuser une mauvaise affaire", video: "", text: `Il vaut parfois mieux ne pas acheter un appareil.

Exemples :
• Carte mère probablement endommagée sans diagnostic possible.
• Verrouillage d'activation.
• Origine douteuse.
• Châssis fortement déformé.
• Batterie présentant des signes de détérioration.
• Coût de réparation supérieur à la valeur raisonnable de revente.` },
    { id: "m5-6", title: "Exercice et quiz", video: "", text: `EXERCICE

Un iPhone coûte 60 €. Son écran coûte 35 €, sa livraison 5 € et les autres dépenses 5 €. Tu estimes pouvoir le revendre 125 €.

1. Quel est le coût total ?
2. Quelle est la différence entre le prix de vente et les dépenses indiquées ?
3. Cette différence représente-t-elle forcément le bénéfice net ?

Correction : 105 € ; 20 € ; non, d'autres frais et obligations peuvent s'appliquer.

QUIZ

1. Un appareil peu cher est-il forcément rentable ?
2. Pourquoi vérifier le verrouillage d'activation ?
3. Que faut-il inclure dans le coût total ?
4. Pourquoi faut-il demander une preuve de transaction ?
5. Dans quel cas faut-il refuser un achat ?

Réponses : non ; éviter un appareil inutilisable ; pièces, livraison et autres coûts ; sécuriser la transaction ; origine douteuse, verrouillage ou risques trop importants.` } ] },

  // ===================== MODULE 06 =====================
  { id: "m6", title: "Les pannes courantes sur iPhone", premium: true, lessons: [
    { id: "m6-1", title: "Les problèmes d’écran", video: "", text: `Objectif du module : reconnaître les symptômes des pannes les plus fréquentes.

Les problèmes d'écran sont très fréquents.

Les symptômes peuvent être :
• Vitre fissurée.
• Image noire.
• Lignes colorées.
• Luminosité irrégulière.
• Tactile défaillant.

Il faut distinguer les défauts de vitre, de dalle, de tactile et de connexion.

Un écran noir ne signifie pas automatiquement que l'ensemble écran est responsable.` },
    { id: "m6-2", title: "Les problèmes de batterie", video: "", text: `Une batterie vieillissante peut entraîner :
• Une autonomie réduite.
• Des arrêts inattendus.
• Des performances limitées dans certaines conditions.
• Des difficultés de charge.

L'état de santé affiché dans iOS constitue un indicateur, mais il ne remplace pas un diagnostic complet.` },
    { id: "m6-3", title: "Les problèmes de charge", video: "", text: `Un iPhone qui ne charge plus peut présenter plusieurs causes possibles :

• Câble défectueux.
• Adaptateur inadapté.
• Connecteur endommagé.
• Batterie dégradée.
• Défaut électronique.

Il faut éviter de remplacer directement le connecteur sans avoir vérifié les autres possibilités.` },
    { id: "m6-4", title: "Les problèmes de caméra", video: "", text: `Une caméra peut présenter :
• Une image noire.
• Une mise au point incorrecte.
• Des vibrations anormales.
• Un problème de stabilisation.
• Une application qui ne détecte pas le module.

Il faut distinguer une panne matérielle d'un problème logiciel.` },
    { id: "m6-5", title: "Les problèmes audio", video: "", text: `Les symptômes peuvent concerner :
• L'écouteur interne.
• Le haut-parleur.
• Le microphone.
• Les appels.
• L'enregistrement audio.

Un problème audio peut également venir d'un réglage ou d'une application.` },
    { id: "m6-6", title: "Les problèmes de réseau", video: "", text: `Un téléphone peut rencontrer :
• Une absence de réseau.
• Une connexion mobile instable.
• Une absence de Wi-Fi.
• Des difficultés Bluetooth.

Ces symptômes ne signifient pas nécessairement qu'une antenne est défectueuse. Les réglages, la carte SIM, le réseau et les circuits internes doivent être pris en compte.` },
    { id: "m6-7", title: "Exercice et quiz", video: "", text: `EXERCICE

Un iPhone possède une autonomie très faible, mais son écran et ses caméras fonctionnent correctement.

1. Quel composant faut-il examiner en priorité ?
2. Est-ce une certitude que la batterie est défectueuse ?
3. Quel autre élément peut influencer l'autonomie ?

Correction : la batterie ; non ; logiciel, applications, température et autres éléments du système.

QUIZ

1. Une absence de charge signifie-t-elle toujours un connecteur cassé ?
2. Quel composant permet l'enregistrement audio ?
3. Une caméra noire est-elle forcément hors service ?
4. Que peut provoquer une batterie dégradée ?
5. Pourquoi faut-il distinguer les symptômes des causes ?

Réponses : non ; microphone ; non ; autonomie réduite et autres symptômes ; un même symptôme peut avoir plusieurs origines.` } ] },

  // ===================== MODULE 07 =====================
  { id: "m7", title: "Le diagnostic professionnel", premium: true, lessons: [
    { id: "m7-1", title: "La méthode de diagnostic", video: "", text: `Objectif du module : apprendre à construire un diagnostic cohérent et documenté.

Un diagnostic professionnel doit suivre une démarche structurée.

1. Recueillir les informations du client.
2. Identifier le modèle exact.
3. Examiner l'état extérieur.
4. Relever les fonctions opérationnelles.
5. Identifier les symptômes.
6. Formuler des hypothèses.
7. Vérifier les hypothèses avec des moyens adaptés.
8. Présenter un devis.

Un diagnostic sérieux doit être reproductible et compréhensible.` },
    { id: "m7-2", title: "L’importance de l’état initial", video: "", text: `Avant toute intervention, il faut documenter les défauts déjà présents.

Cette étape permet de protéger le client et le réparateur.

La fiche d'entrée peut contenir :
• Modèle.
• Numéro de dossier.
• Description du problème.
• État du châssis.
• État de l'écran.
• Fonctions testées.
• Accessoires confiés.
• Date de dépôt.

Les informations personnelles doivent être limitées à ce qui est nécessaire.` },
    { id: "m7-3", title: "Établir des hypothèses", video: "", text: `Un symptôme peut avoir plusieurs causes.

Exemple : un téléphone redémarre régulièrement.

Hypothèses possibles :
• Problème logiciel.
• Batterie dégradée.
• Défaut de connexion.
• Problème électronique.
• Composant périphérique défectueux.

Le diagnostic doit permettre de réduire progressivement les possibilités.` },
    { id: "m7-4", title: "Différencier une panne simple d’une panne avancée", video: "", text: `Une panne simple peut concerner un composant remplaçable.

Une panne avancée peut concerner :
• Un circuit électronique.
• Une carte mère.
• Une fonction biométrique.
• Une défaillance intermittente.
• Plusieurs composants simultanément.

Le réparateur doit connaître ses limites et orienter les cas complexes vers un spécialiste.` },
    { id: "m7-5", title: "Rédiger un compte rendu", video: "", text: `Un bon compte rendu contient :

Problème déclaré : ce que le client explique.

Constat : les défauts réellement observés.

Hypothèse : l'origine probable.

Intervention proposée : ce qui pourrait résoudre le problème.

Limites : les incertitudes et risques éventuels.

Tarif : le montant annoncé et les conditions du devis.` },
    { id: "m7-6", title: "Exercice et quiz", video: "", text: `EXERCICE

Un iPhone ne démarre plus après une chute.

Rédige un diagnostic provisoire sans affirmer immédiatement que la carte mère est cassée.

Correction attendue : indiquer que l'appareil ne démarre pas après un choc, relever son état extérieur, expliquer que plusieurs composants peuvent être concernés et qu'un examen complémentaire est nécessaire avant de confirmer l'origine.

QUIZ

1. Pourquoi relever l'état initial ?
2. Une hypothèse est-elle une certitude ?
3. Que doit contenir un compte rendu ?
4. Quand faut-il orienter vers un spécialiste ?
5. Pourquoi faut-il documenter les tests ?

Réponses : connaître les défauts préexistants ; non ; constat, hypothèse, intervention et limites ; lorsque la panne dépasse ses compétences ; garantir la traçabilité.` } ] },

  // ===================== MODULE 08 =====================
  { id: "m8", title: "Les écrans d’iPhone", premium: true, lessons: [
    { id: "m8-1", title: "La composition d’un écran", video: "", text: `Objectif du module : maîtriser les technologies d'affichage, les pannes et les critères de choix des pièces.

Un écran peut comprendre :
• Une vitre extérieure.
• Une dalle.
• Une couche tactile.
• Des nappes de connexion.
• Des éléments associés selon le modèle.

La dalle produit l'image, tandis que le tactile détecte les contacts.

Une fissure de vitre ne signifie donc pas nécessairement que la dalle et le tactile sont hors service.` },
    { id: "m8-2", title: "LCD et OLED", video: "", text: `Le LCD utilise un rétroéclairage.

L'OLED utilise des pixels capables de produire leur propre lumière.

Comparaison :
• Rétroéclairage : LCD oui, OLED non.
• Noirs : LCD moins profonds, OLED très profonds.
• Contraste : LCD plus limité, OLED élevé.
• Conception : différente selon le modèle, dans les deux cas.

La qualité d'une pièce dépend aussi de sa fabrication et de sa calibration.` },
    { id: "m8-3", title: "Les catégories d’écrans de remplacement", video: "", text: `On rencontre notamment :
• Pièces d'origine.
• Pièces d'origine reconditionnées.
• Écrans compatibles.
• Écrans compatibles LCD.
• Écrans compatibles OLED.

Les termes « Premium », « Standard » ou « Haute qualité » sont des appellations commerciales et ne constituent pas une certification universelle.

Il faut comparer les caractéristiques réelles et la garantie.` },
    { id: "m8-4", title: "Diagnostiquer un écran", video: "", text: `Il faut différencier :

Défaut d'affichage : image noire, lignes, taches, scintillement.

Défaut tactile : zones non réactives, contacts fantômes, réponse irrégulière.

Défaut mécanique : vitre fissurée, châssis déformé, mauvais ajustement.

Défaut de connexion : fonctionnement intermittent ou absence de communication.

Un seul symptôme ne suffit pas toujours à déterminer la pièce responsable.` },
    { id: "m8-5", title: "La compatibilité", video: "", text: `Avant l'achat, vérifier :
• Le modèle exact.
• La version.
• La référence de la pièce.
• Les connecteurs.
• Les dimensions.
• La technologie.
• Les fonctions prises en charge.

Un écran d'iPhone 13 n'est pas automatiquement compatible avec un iPhone 13 Pro.` },
    { id: "m8-6", title: "True Tone et fonctions associées", video: "", text: `True Tone adapte la balance des blancs selon l'environnement lumineux.

Face ID repose sur le système TrueDepth et ne doit pas être confondu avec la caméra avant classique.

Les capteurs et composants situés dans la partie supérieure peuvent être importants lors d'une intervention sur l'écran.

Il faut vérifier leur fonctionnement et respecter les contraintes de configuration propres à chaque génération.` },
    { id: "m8-7", title: "Contrôle qualité", video: "", text: `Après intervention, contrôler :
• Affichage.
• Luminosité.
• Couleurs.
• Tactile sur toute la surface.
• True Tone lorsqu'il est pris en charge.
• Caméra avant.
• Face ID.
• Capteur de proximité.
• Écouteur interne.
• Alignement et finition.

La résistance à l'eau d'origine ne doit jamais être considérée comme automatiquement garantie après ouverture.` },
    { id: "m8-8", title: "Étude de cas et quiz", video: "", text: `ÉTUDE DE CAS

Un iPhone présente une vitre fissurée, mais l'image et le tactile fonctionnent.

Il faut documenter l'état initial, identifier le modèle, déterminer si une solution de remplacement complet est nécessaire et expliquer les possibilités au client.

QUIZ

1. Quelle est la différence principale entre LCD et OLED ?
2. Le tactile et l'affichage sont-ils la même fonction ?
3. Les appellations Premium sont-elles des normes universelles ?
4. Pourquoi vérifier le modèle exact ?
5. Que faut-il tester après une réparation ?

Réponses : rétroéclairage contre pixels autoémissifs ; non ; non ; éviter les incompatibilités ; affichage, tactile et fonctions associées.` } ] },

  // ===================== MODULE 09 =====================
  { id: "m9", title: "Les batteries d’iPhone", premium: true, lessons: [
    { id: "m9-1", title: "Fonctionnement d’une batterie", video: "", text: `Objectif du module : comprendre le fonctionnement des batteries, leurs indicateurs et les risques liés à leur dégradation.

Les iPhone utilisent des batteries lithium-ion.

Une batterie stocke de l'énergie électrique et la restitue pour alimenter les différents composants.

Sa capacité et ses performances évoluent avec le temps, les cycles d'utilisation et les conditions d'exploitation.` },
    { id: "m9-2", title: "Comprendre la santé de batterie", video: "", text: `Dans iOS, la rubrique consacrée à l'état de la batterie peut afficher une capacité maximale estimée.

Cette valeur représente une estimation de la capacité actuelle par rapport à celle d'une batterie neuve.

Elle ne donne pas une mesure parfaite de tous les aspects de la batterie.

Une capacité maximale plus faible peut être associée à une autonomie réduite.` },
    { id: "m9-3", title: "Reconnaître une batterie dégradée", video: "", text: `Les symptômes possibles sont :
• Autonomie anormalement courte.
• Arrêts inattendus.
• Messages de maintenance.
• Comportement de charge inhabituel.
• Performances affectées dans certaines conditions.

Il faut distinguer les problèmes de batterie des problèmes logiciels ou électroniques.` },
    { id: "m9-4", title: "Comprendre les cycles", video: "", text: `Un cycle correspond à l'utilisation cumulée d'une quantité d'énergie équivalente à 100 % de la capacité de la batterie.

Cela ne signifie pas qu'un cycle doit obligatoirement être effectué en une seule recharge.

Les habitudes d'utilisation et les conditions thermiques influencent le vieillissement.` },
    { id: "m9-5", title: "Comprendre les pièces de remplacement", video: "", text: `Les batteries proposées sur le marché peuvent avoir différentes origines et qualités.

Il faut examiner :
• La provenance.
• La référence.
• La capacité annoncée.
• Les certifications et informations disponibles.
• La garantie.
• La réputation du fournisseur.

Une capacité annoncée très élevée ne constitue pas à elle seule une preuve de qualité.` },
    { id: "m9-6", title: "Les messages iOS et la reconnaissance des pièces", video: "", text: `Selon le modèle, la version d'iOS et la provenance de la pièce, le téléphone peut afficher des informations concernant la batterie installée.

Il faut distinguer :
• L'état physique de la batterie.
• Les informations de reconnaissance de la pièce.
• La capacité maximale affichée.
• Les fonctions de gestion disponibles.

Il ne faut jamais promettre qu'une batterie remplacée affichera nécessairement les mêmes informations qu'une pièce d'origine.` },
    { id: "m9-7", title: "Sécurité des batteries", video: "", text: `Les batteries lithium-ion présentent des risques lorsqu'elles sont endommagées.

Une batterie gonflée, perforée, déformée, anormalement chaude ou présentant une odeur inhabituelle doit être considérée comme potentiellement dangereuse.

Il ne faut pas la comprimer, la percer, la plier, la chauffer ou poursuivre une intervention improvisée.

La prise en charge doit être confiée à une personne qualifiée, avec les procédures et équipements adaptés.` },
    { id: "m9-8", title: "Contrôle après intervention", video: "", text: `Les contrôles doivent porter sur :
• La détection de la batterie.
• Les informations disponibles dans iOS.
• Le comportement de charge.
• La stabilité du fonctionnement.
• L'absence de message anormal.
• L'état général de l'appareil.` },
    { id: "m9-9", title: "Étude de cas et quiz", video: "", text: `ÉTUDE DE CAS

Un client indique que son iPhone se décharge rapidement alors que sa capacité maximale semble encore correcte.

Il faut envisager plusieurs possibilités : utilisation intensive, applications actives, conditions thermiques, problème logiciel ou défaut matériel.

Il serait incorrect de conclure automatiquement à une batterie défectueuse.

QUIZ

1. Quelle technologie de batterie utilise l'iPhone ?
2. Que représente la capacité maximale ?
3. Un cycle doit-il être effectué en une seule recharge ?
4. Que faire face à une batterie gonflée ?
5. Une capacité annoncée élevée garantit-elle la qualité ?

Réponses : lithium-ion ; capacité estimée par rapport à l'état neuf ; non ; arrêter l'intervention et faire appel à une personne qualifiée ; non.` } ] },

  // ===================== MODULE 10 =====================
  { id: "m10", title: "Les autres composants et leurs réparations", premium: true, lessons: [
    { id: "m10-1", title: "Les caméras", video: "", text: `Objectif du module : comprendre les pannes touchant les caméras, le son, les connecteurs et les boutons.

Les systèmes photo varient selon les générations.

Un iPhone peut intégrer :
• Une caméra principale.
• Une caméra ultra grand-angle.
• Un téléobjectif.
• Une caméra avant.

Les pannes possibles incluent une image noire, une mise au point défectueuse, une stabilisation anormale ou une détection impossible du module.

Le diagnostic doit identifier précisément la caméra concernée.` },
    { id: "m10-2", title: "Les microphones", video: "", text: `Les iPhone possèdent plusieurs microphones répartis dans l'appareil.

Ils sont utilisés pour les appels, les vidéos et les enregistrements.

Une panne peut entraîner :
• Une voix inaudible.
• Un son étouffé.
• Un enregistrement incomplet.
• Une mauvaise qualité audio.

Il faut identifier quel microphone est concerné avant d'envisager une réparation.` },
    { id: "m10-3", title: "Les haut-parleurs", video: "", text: `L'iPhone possède différents systèmes de restitution audio.

Il faut différencier :
• L'écouteur interne.
• Le haut-parleur principal.
• Les sorties audio utilisées dans différentes situations.

Un son faible peut venir d'un problème logiciel, d'une obstruction, d'un composant ou d'une connexion.` },
    { id: "m10-4", title: "Les connecteurs de charge", video: "", text: `Lightning et USB-C sont deux technologies différentes.

Le connecteur permet la recharge et, selon l'appareil et les conditions, le transfert de données.

Un défaut peut concerner le connecteur lui-même, le câble, l'alimentation ou les circuits électroniques.` },
    { id: "m10-5", title: "Les boutons et nappes associées", video: "", text: `Les boutons physiques peuvent commander :
• Le volume.
• Le verrouillage.
• Certaines fonctions système.
• Les actions associées à des boutons supplémentaires selon le modèle.

Un bouton qui ne répond plus peut être lié au mécanisme physique, à une nappe ou à un défaut électronique.` },
    { id: "m10-6", title: "Les antennes et la connectivité", video: "", text: `Les antennes permettent les communications sans fil.

Elles participent notamment au fonctionnement du réseau mobile, du Wi-Fi, du Bluetooth et d'autres technologies selon les appareils.

Une panne réseau ne signifie pas nécessairement qu'une antenne doit être remplacée.

Il faut d'abord examiner la configuration, les conditions réseau et les éventuels défauts matériels.` },
    { id: "m10-7", title: "Étude de cas et quiz", video: "", text: `ÉTUDE DE CAS

Un client explique que son iPhone ne transmet plus correctement sa voix pendant les appels.

Il faut déterminer si le problème concerne le microphone, l'application, les réglages ou un autre élément du système audio.

QUIZ

1. Combien de microphones peut posséder un iPhone ?
2. Une panne de caméra signifie-t-elle toujours que le module est cassé ?
3. À quoi sert le connecteur de charge ?
4. Les antennes interviennent-elles dans les communications sans fil ?
5. Pourquoi identifier le composant exact avant toute commande ?

Réponses : plusieurs ; non ; recharge et données selon le modèle ; oui ; éviter une réparation inutile ou incompatible.` } ] },

  // ===================== MODULE 11 =====================
  { id: "m11", title: "Les méthodes et bonnes pratiques de réparation", premium: true, lessons: [
    { id: "m11-1", title: "Préparer une intervention", video: "", text: `Objectif du module : adopter une organisation professionnelle et comprendre les règles qui garantissent la qualité d'une intervention.

Avant toute intervention, il faut :
• Identifier l'appareil.
• Recueillir les informations du client.
• Examiner l'état initial.
• Déterminer le problème.
• Vérifier la disponibilité de la pièce.
• Présenter un devis.
• Obtenir l'accord du client.

Aucune intervention payante ne doit être réalisée sans accord clair sur les conditions.` },
    { id: "m11-2", title: "Organiser les pièces", video: "", text: `Les composants doivent être identifiés et rangés.

Il faut éviter de mélanger les vis et les petites pièces provenant de différents appareils.

Une bonne organisation réduit les risques d'erreurs et facilite les contrôles.` },
    { id: "m11-3", title: "Protéger les données du client", video: "", text: `Les téléphones contiennent des informations personnelles.

Le réparateur doit :
• Respecter la confidentialité.
• Ne pas consulter les contenus personnels sans autorisation.
• Limiter les manipulations aux besoins de la réparation.
• Éviter de demander les mots de passe personnels.
• Expliquer les éventuelles opérations nécessitant une interaction du client.

Les données doivent rester protégées pendant toute la durée de l'intervention.` },
    { id: "m11-4", title: "Gérer les pièces et fournisseurs", video: "", text: `Un bon fournisseur doit être évalué selon :
• La qualité des pièces.
• La précision des descriptions.
• La compatibilité.
• Les délais.
• Les garanties.
• Le service après-vente.
• La gestion des retours.

Il est recommandé de conserver les factures et références des pièces utilisées.` },
    { id: "m11-5", title: "Gérer les erreurs", video: "", text: `Lorsqu'un problème survient, il faut :
1. Arrêter l'intervention.
2. Identifier les faits.
3. Ne pas aggraver la situation.
4. Documenter le problème.
5. Informer le client si nécessaire.
6. Faire appel à une personne compétente.

Il ne faut jamais dissimuler un dommage causé pendant une intervention.` },
    { id: "m11-6", title: "Construire une fiche de suivi", video: "", text: `Une fiche de suivi peut comprendre :

• Numéro du dossier.
• Modèle.
• Date de dépôt.
• Problème déclaré.
• Diagnostic.
• Pièces commandées.
• Fournisseur.
• Intervention réalisée.
• Tests effectués.
• Date de restitution.

Cette fiche facilite le suivi et le service après-vente.` },
    { id: "m11-7", title: "Quiz", video: "", text: `QUIZ

1. Pourquoi obtenir l'accord du client ?
2. Pourquoi conserver les références des pièces ?
3. Comment réagir lorsqu'une erreur survient ?
4. Pourquoi protéger les données personnelles ?
5. Quel est l'intérêt d'une fiche de suivi ?

Réponses : autoriser clairement l'intervention ; assurer la traçabilité ; arrêter, documenter et informer ; respecter la confidentialité ; suivre chaque réparation.` } ] },

  // ===================== MODULE 12 =====================
  { id: "m12", title: "Le remontage et les contrôles après réparation", premium: true, lessons: [
    { id: "m12-1", title: "Pourquoi le contrôle final est essentiel", video: "", text: `Objectif du module : comprendre l'importance de la finition, des contrôles et de la restitution.

Une pièce qui semble fonctionner ne garantit pas que toute l'intervention est réussie.

Un contrôle final permet de détecter les défauts avant la restitution.

Il contribue également à limiter les retours et les litiges.` },
    { id: "m12-2", title: "Les tests fonctionnels", video: "", text: `Selon la réparation réalisée, les fonctions à contrôler peuvent inclure :

• Démarrage.
• Affichage.
• Tactile.
• Caméras.
• Microphones.
• Haut-parleurs.
• Boutons.
• Charge.
• Réseau.
• Wi-Fi.
• Bluetooth.
• Face ID ou Touch ID lorsque cela est pertinent.

Il faut effectuer les tests adaptés au modèle et à la réparation.` },
    { id: "m12-3", title: "Les contrôles physiques", video: "", text: `Il faut vérifier :
• L'état du châssis.
• L'alignement des éléments.
• L'absence de jeu anormal.
• La finition.
• La propreté extérieure.
• L'absence de dommage visible.

La réparation doit présenter un résultat propre.` },
    { id: "m12-4", title: "La restitution au client", video: "", text: `Lors de la restitution, le réparateur doit expliquer :

• La réparation réalisée.
• Les pièces utilisées.
• Les tests effectués.
• Les éventuelles limites.
• Les conditions de garantie.
• Les recommandations d'utilisation.

Le client doit pouvoir comprendre ce qui a été fait sur son appareil.` },
    { id: "m12-5", title: "Le service après-vente", video: "", text: `Une réparation peut nécessiter un suivi.

Il faut prévoir :
• Une procédure de réclamation.
• Un moyen de retrouver le dossier.
• Une traçabilité des pièces.
• Des conditions de garantie clairement expliquées.
• Un traitement honnête des défauts signalés.

Les garanties légales applicables en France doivent être respectées.` },
    { id: "m12-6", title: "Exercice et quiz", video: "", text: `EXERCICE

Un écran a été remplacé. L'affichage fonctionne, mais Face ID ne fonctionne plus.

Peut-on considérer que la réparation est entièrement validée ?

Correction : non. Il faut relever le problème, examiner les composants concernés, comparer avec l'état initial et informer le client. Il ne faut pas déclarer la réparation entièrement réussie si une fonction importante ne fonctionne plus.

QUIZ

1. Pourquoi effectuer un contrôle final ?
2. Faut-il vérifier uniquement la pièce remplacée ?
3. Que doit contenir une restitution ?
4. Pourquoi conserver les dossiers ?
5. Faut-il signaler une fonction qui ne fonctionne plus ?

Réponses : détecter les défauts ; non ; réparation, pièces et résultats des tests ; traçabilité ; oui.` } ] },

  // ===================== MODULE 13 =====================
  { id: "m13", title: "Rentabilité et gestion d’une activité de réparation", premium: true, lessons: [
    { id: "m13-1", title: "Comprendre le coût d’une réparation", video: "", text: `Objectif du module : apprendre à calculer les coûts, établir des devis et comprendre les obligations d'une activité professionnelle.

Une réparation possède plusieurs coûts.

Il faut distinguer :
• Le prix de la pièce.
• Les frais de livraison.
• Les consommables.
• Le temps de travail.
• Les frais de fonctionnement.
• Les éventuels frais de retour ou de garantie.

Le prix de vente ne doit pas être choisi uniquement en fonction du prix d'achat de la pièce.` },
    { id: "m13-2", title: "Calculer une marge", video: "", text: `Exemple fictif :

• Écran : 35 €
• Livraison : 5 €
• Consommables : 2 €
• Coût direct : 42 €
• Prix facturé : 75 €
• Différence : 33 €

La différence de 33 € n'est pas automatiquement le bénéfice net.

Il faut encore tenir compte des frais de fonctionnement, des cotisations, des impôts éventuels et des autres dépenses.` },
    { id: "m13-3", title: "Construire un devis", video: "", text: `Un devis doit être clair et compréhensible.

Il doit préciser :
• L'identité professionnelle requise.
• Le modèle de l'appareil.
• La panne constatée.
• La prestation proposée.
• Le prix des pièces.
• Le coût de la main-d'œuvre.
• Les frais supplémentaires éventuels.
• Les conditions de garantie.
• Les conditions de paiement.

Les obligations légales dépendent notamment du statut et de la situation de l'entreprise.` },
    { id: "m13-4", title: "Choisir ses fournisseurs", video: "", text: `Il est préférable de comparer plusieurs fournisseurs.

Les critères à examiner :
• Fiabilité.
• Prix.
• Qualité.
• Compatibilité.
• Garantie.
• Délais de livraison.
• Politique de retour.

Un fournisseur très bon marché n'est pas nécessairement le plus rentable si ses pièces entraînent beaucoup de retours.` },
    { id: "m13-5", title: "Gérer les stocks", video: "", text: `Un stock trop important immobilise de l'argent.

Un stock insuffisant peut retarder les réparations.

Il faut suivre :
• Les pièces disponibles.
• Les références.
• Les quantités.
• Les dates d'achat.
• Les fournisseurs.
• Les pièces défectueuses.
• Les retours.

Il est conseillé de commencer avec une organisation simple et de développer le stock en fonction de la demande réelle.` },
    { id: "m13-6", title: "Les obligations professionnelles", video: "", text: `En France, une activité commerciale ou artisanale doit respecter les règles applicables à son statut.

Cela peut concerner :
• La déclaration de l'activité.
• Les obligations comptables.
• La facturation.
• Les garanties.
• La protection des consommateurs.
• Les données personnelles.
• Les règles de vente à distance lorsqu'elles s'appliquent.

Une personne mineure doit vérifier les possibilités légales de création et de gestion d'activité avec son représentant légal et les organismes compétents avant de proposer des prestations commerciales.` },
    { id: "m13-7", title: "Exercice et quiz", video: "", text: `EXERCICE

Une réparation coûte 48 € en pièces et frais directs. Elle est facturée 85 €.

1. Quelle est la différence entre les deux montants ?
2. Est-ce le bénéfice net ?
3. Pourquoi faut-il conserver les justificatifs ?

Correction : 37 € ; non ; pour la comptabilité, le suivi des coûts et la traçabilité.

QUIZ

1. Le prix d'une pièce représente-t-il le coût total ?
2. La marge brute est-elle le bénéfice net ?
3. Pourquoi comparer les fournisseurs ?
4. Pourquoi gérer les stocks ?
5. Une activité doit-elle respecter les règles professionnelles applicables ?

Réponses : non ; non ; qualité et rentabilité ; maîtriser les coûts ; oui.` } ] },

  // ===================== MODULE 14 =====================
  { id: "m14", title: "Mise en pratique : études de cas réelles", premium: true, lessons: [
    { id: "m14-1", title: "Cas pratique : iPhone avec écran fissuré", video: "", text: `Objectif du module : mettre en application les connaissances acquises dans les modules précédents.

Ce dernier module sert à vérifier que l'élève sait réfléchir comme un réparateur et non simplement mémoriser des définitions.

SITUATION

Un client possède un iPhone 12.

Il indique que le téléphone est tombé et que la vitre est fissurée.

Il précise :
• L'image reste visible.
• Le tactile fonctionne.
• La caméra avant fonctionne.
• Face ID fonctionne.

TRAVAIL DEMANDÉ

1. Identifier le problème visible.
2. Relever les fonctions opérationnelles.
3. Identifier le modèle exact.
4. Déterminer les informations nécessaires pour choisir une pièce.
5. Préparer un devis.
6. Définir les contrôles après réparation.

CORRECTION

Le problème visible concerne l'écran.

Le diagnostic doit confirmer l'étendue des dommages et l'état des fonctions associées.

Il faut sélectionner une pièce compatible avec l'iPhone 12 exact, vérifier sa technologie et sa qualité, puis effectuer des tests complets après l'intervention.` },
    { id: "m14-2", title: "Cas pratique : iPhone avec autonomie faible", video: "", text: `SITUATION

Un client possède un iPhone 11.

Il indique que son téléphone se décharge rapidement.

L'appareil fonctionne correctement et ne présente aucun défaut d'affichage.

TRAVAIL DEMANDÉ

1. Quel composant doit être examiné ?
2. Quelles informations faut-il relever ?
3. Quels autres facteurs peuvent influencer l'autonomie ?
4. Peut-on commander directement une batterie ?
5. Quelles informations faut-il communiquer au client ?

CORRECTION

La batterie constitue une piste importante, mais le diagnostic doit également considérer les applications, les réglages, la température et les éventuels problèmes logiciels.

Il faut relever les informations disponibles sur l'état de la batterie avant de conclure.` },
    { id: "m14-3", title: "Cas pratique : iPhone qui ne charge plus", video: "", text: `SITUATION

Un client dépose un iPhone 15.

Il explique que le téléphone ne semble plus charger.

TRAVAIL DEMANDÉ

1. Identifier le type de connecteur.
2. Quelles causes peuvent expliquer le problème ?
3. Pourquoi ne faut-il pas commander directement un connecteur ?
4. Quelles informations faut-il communiquer au client ?

CORRECTION

L'iPhone 15 utilise USB-C.

Le problème peut venir du câble, de l'adaptateur, du connecteur, de la batterie ou de circuits électroniques.

Il faut réaliser un diagnostic avant de commander une pièce.` },
    { id: "m14-4", title: "Cas pratique : iPhone acheté pour réparation", video: "", text: `SITUATION

Tu trouves un iPhone 13 à vendre pour 70 €.

Le vendeur indique que l'écran est cassé, mais que le téléphone fonctionne.

Un écran compatible est annoncé à 40 €.

Les frais de livraison sont de 5 €.

Tu estimes qu'un appareil fonctionnel de ce modèle pourrait être revendu 150 €.

TRAVAIL DEMANDÉ

1. Quel est le coût d'achat et de pièce ?
2. Quel est le coût total avant les autres dépenses ?
3. Quelle est la différence avec le prix de vente estimé ?
4. Quelles vérifications sont indispensables avant l'achat ?
5. Pourquoi cette différence n'est-elle pas un bénéfice garanti ?

CORRECTION

• Achat : 70 €.
• Écran : 40 €.
• Livraison : 5 €.
• Total : 115 €.
• Différence avec la vente estimée : 35 €.

Il faut encore tenir compte des consommables, du temps, des frais de vente, des éventuels défauts cachés et des obligations applicables.` },
    { id: "m14-5", title: "Cas pratique : client mécontent", video: "", text: `SITUATION

Un client revient après une réparation d'écran.

Il explique que la luminosité lui semble différente.

TRAVAIL DEMANDÉ

1. Comment accueillir sa réclamation ?
2. Pourquoi faut-il consulter le dossier initial ?
3. Quels contrôles effectuer ?
4. Comment expliquer une différence de qualité entre deux technologies ou fournisseurs ?
5. Pourquoi ne faut-il pas rejeter automatiquement la responsabilité sur le client ?

CORRECTION

Il faut écouter le client, examiner le téléphone et consulter la fiche de réparation.

Les contrôles doivent porter sur l'affichage, la luminosité, les réglages et la référence de la pièce installée.

Le réparateur doit expliquer les constatations et proposer une solution adaptée aux conditions de garantie.` },
    { id: "m14-6", title: "Construire un diagnostic complet", video: "", text: `SITUATION FINALE

Un client dépose un iPhone 13 Pro.

Il indique :
• Une autonomie très faible.
• Un problème intermittent de caméra.
• Une vitre arrière endommagée.
• Un téléphone qui fonctionne encore.

TRAVAIL DEMANDÉ

Rédige un dossier complet comprenant :

1. L'identification de l'appareil.
2. Les problèmes déclarés.
3. Les constats.
4. Les hypothèses.
5. Les contrôles nécessaires.
6. Les réparations envisageables.
7. Le coût estimé.
8. Les limites de l'intervention.
9. Les tests après réparation.

CORRECTION ATTENDUE

L'élève doit distinguer les trois problèmes et ne pas les considérer comme une seule panne.

Il doit analyser séparément la batterie, la caméra et la vitre arrière.

Il doit également prendre en compte la sécurité, les risques liés à une vitre arrière endommagée, la disponibilité des pièces et la difficulté de certaines interventions.

Une estimation ne doit être communiquée qu'après vérification des références et des conditions techniques.` },
    { id: "m14-7", title: "Examen final et conclusion", video: "", text: `EXAMEN FINAL — HAXX REPAIR

L'examen final permet de vérifier les connaissances acquises pendant toute la formation.

PARTIE 1 — CONNAISSANCES TECHNIQUES

1. Quelle est la différence entre LCD et OLED ?
2. Quel est le rôle de la carte mère ?
3. Quelle technologie de batterie est utilisée dans les iPhone ?
4. Quelle différence existe entre Lightning et USB-C ?
5. À quoi sert le capteur de proximité ?
6. Quelle est la fonction de Face ID ?
7. Pourquoi une nappe est-elle importante ?
8. Quel est le rôle d'un diagnostic ?
9. Pourquoi une batterie gonflée nécessite-t-elle une prise en charge particulière ?
10. Pourquoi faut-il identifier précisément le modèle ?

PARTIE 2 — GESTION DES RÉPARATIONS

11. Quels éléments doivent apparaître dans un devis ?
12. Pourquoi faut-il documenter l'état initial ?
13. Comment choisir un fournisseur ?
14. Pourquoi conserver les références des pièces ?
15. Que faut-il contrôler après une réparation ?
16. Pourquoi la différence entre prix de vente et coût direct n'est-elle pas le bénéfice net ?
17. Pourquoi protéger les données personnelles du client ?
18. Comment réagir face à une panne dépassant ses compétences ?

PARTIE 3 — ÉTUDE DE CAS

Un client dépose un iPhone 14 Pro qui présente :
• Un écran fissuré.
• Une autonomie réduite.
• Un problème de haut-parleur.

L'élève doit rédiger :
• Un diagnostic.
• Une liste des contrôles.
• Les pièces potentiellement concernées.
• Un devis estimatif.
• Un compte rendu de restitution.

BARÈME RECOMMANDÉ

• Moins de 10/20 : bases à revoir.
• 10 à 12/20 : niveau débutant acquis.
• 13 à 15/20 : bonnes connaissances.
• 16 à 18/20 : très bonne maîtrise théorique.
• 19 à 20/20 : excellente maîtrise théorique.

Important : réussir cet examen théorique ne constitue pas une certification professionnelle et ne remplace pas une pratique encadrée en atelier.

FIN DE LA FORMATION THÉORIQUE HAXX REPAIR

Félicitations ! Tu as parcouru les 14 modules de la formation.

Tu as étudié :
• Les générations d'iPhone.
• Les composants internes.
• Les équipements.
• L'achat d'appareils endommagés.
• Les pannes courantes.
• Le diagnostic.
• Les écrans.
• Les batteries.
• Les autres composants.
• Les bonnes pratiques.
• Les contrôles après réparation.
• La gestion d'une activité.
• Les études de cas.

La réparation professionnelle repose sur trois piliers : les connaissances, la méthode et la sécurité.

Un bon réparateur ne se contente pas de changer une pièce : il comprend le problème, explique son intervention et vérifie le résultat.

HAXX REPAIR — Comprendre. Diagnostiquer. Réparer.` } ] },
];
