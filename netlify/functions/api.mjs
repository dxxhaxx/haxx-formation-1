
import { getStore } from "@netlify/blobs";
import crypto from "node:crypto";
 
// ---------- CONTENU DE LA FORMATION ----------
// Contenu pédagogique HAXX REPAIR.
// Le serveur ne transmet que les leçons autorisées par le niveau de licence.
// Les textes utilisent des retours à la ligne affichés par formation.html.
const lesson = (id, title, text, video = "") => ({ id, title, text, video });
 
const MODULES = [
  {
    id: "m01", title: "Module 01 — Introduction à la réparation iPhone", premium: false,
    lessons: [
      lesson("m01-01", "Découvrir le métier de réparateur iPhone", `OBJECTIFS\nComprendre le rôle du réparateur, les qualités nécessaires et les limites de son intervention.\n\nEN QUOI CONSISTE LE MÉTIER ?\nLe réparateur examine un appareil, recueille les symptômes décrits par son propriétaire, établit un diagnostic, propose une intervention et contrôle le résultat. Les interventions courantes concernent les écrans, batteries, caméras, connecteurs, boutons et composants audio.\n\nREMPLACER N'EST PAS DIAGNOSTIQUER\nUn téléphone qui ne charge plus n'a pas nécessairement un connecteur cassé. Le problème peut venir du câble, de l'adaptateur, de la batterie, du connecteur ou d'un circuit électronique. Remplacer une pièce sans vérifier l'origine du problème peut entraîner une dépense inutile.\n\nQUALITÉS IMPORTANTES\n• Précision : les composants et connecteurs sont fragiles.\n• Patience : une intervention ne doit pas être précipitée.\n• Organisation : chaque pièce doit être identifiée et rangée.\n• Logique : les symptômes doivent être analysés avant de choisir une réparation.\n• Honnêteté : les limites et incertitudes doivent être expliquées au client.\n\nÀ RETENIR\nUn bon réparateur ne se contente pas de changer des pièces. Il comprend le problème, explique son intervention et vérifie le résultat.`),
      lesson("m01-02", "Les composants essentiels d'un iPhone", `OBJECTIFS\nIdentifier les principaux éléments d'un iPhone et comprendre leur fonction.\n\nÉCRAN\nL'écran regroupe des éléments d'affichage et de détection tactile. Une fissure extérieure ne signifie pas automatiquement que la dalle ou le tactile sont hors service.\n\nBATTERIE\nLa batterie lithium-ion fournit l'énergie à l'appareil. Sa capacité évolue avec le temps et l'utilisation. Une batterie gonflée, perforée, déformée ou anormalement chaude nécessite l'arrêt de l'intervention et une prise en charge qualifiée.\n\nCARTE MÈRE\nLa carte mère accueille des circuits essentiels au fonctionnement du téléphone : traitement, alimentation, communication et gestion de nombreux composants. Une panne électronique peut toucher plusieurs fonctions.\n\nAUTRES ÉLÉMENTS\nLes caméras capturent les images, les microphones enregistrent le son, les haut-parleurs le restituent, les antennes assurent les communications sans fil et les nappes relient différents composants.\n\nÀ RETENIR\nUn même symptôme peut avoir plusieurs causes. Il faut identifier le composant réellement concerné avant de commander une pièce.`),
      lesson("m01-03", "Les premières règles de diagnostic et de sécurité", `UNE MÉTHODE DE BASE\n1. Écouter la description du problème.\n2. Identifier précisément le modèle.\n3. Examiner l'état extérieur.\n4. Relever les fonctions qui marchent et celles qui ne marchent pas.\n5. Formuler plusieurs hypothèses si nécessaire.\n6. Vérifier les hypothèses avec des moyens adaptés.\n7. Expliquer le résultat et établir un devis avant toute intervention payante.\n\nÉTAT INITIAL\nNoter les dommages déjà présents, les fonctions testées et les accessoires confiés. Une fiche d'entrée et des photos prises avec l'accord du client permettent de garder une trace de l'état initial.\n\nSÉCURITÉ\nLes batteries lithium-ion et les circuits électroniques demandent des précautions adaptées. Ne jamais improviser sur une batterie endommagée, forcer un connecteur ou poursuivre une opération dans des conditions dangereuses. Faire appel à une personne qualifiée lorsque l'opération dépasse son niveau de compétence.\n\nCONFIDENTIALITÉ\nLes données du client doivent rester privées. Ne pas consulter ses photos, messages ou applications sans autorisation.\n\nÀ RETENIR\nLe diagnostic, la sécurité et le respect du client sont aussi importants que la réparation elle-même.`),
      lesson("m01-04", "Vocabulaire essentiel du réparateur", `TERMINOLOGIE\n• Dalle : partie qui produit l'image.\n• Tactile : système qui détecte les contacts du doigt.\n• Nappe : circuit souple reliant des éléments.\n• Connecteur : interface de connexion électrique.\n• Carte mère : circuit électronique principal.\n• LCD : technologie d'affichage utilisant un rétroéclairage.\n• OLED : technologie dans laquelle les pixels produisent leur propre lumière.\n• Diagnostic : analyse destinée à rechercher l'origine d'un défaut.\n• Compatibilité : correspondance entre une pièce et un modèle précis.\n• Reconditionné : produit ou composant remis en état après utilisation.\n• Micro-soudure : technique spécialisée de réparation électronique.\n• Châssis : structure physique du téléphone.\n• Face ID : système de reconnaissance faciale Apple.\n• True Tone : fonction d'adaptation de la balance des blancs.\n\nEXERCICE\nUn iPhone affiche une image normale, mais une partie du tactile ne répond plus. Quel type de fonction semble affecté ?\nRéponse attendue : la détection tactile. Cela ne suffit toutefois pas à prouver quelle pièce est responsable ; un diagnostic reste nécessaire.`)
    ]
  },
  {
    id: "m02", title: "Module 02 — Les générations d'iPhone", premium: true,
    lessons: [
      lesson("m02-01", "Comprendre les grandes familles d'iPhone", `OBJECTIF\nSavoir situer un appareil dans l'évolution des générations Apple.\n\nREPÈRES HISTORIQUES\nLa formation couvre les iPhone 7 et 7 Plus, 8 et 8 Plus, X, XR, XS, 11, 12, 13, 14, 15, 16 et les générations commercialisées ensuite. Chaque famille comporte parfois plusieurs variantes : mini, Plus, Pro et Pro Max.\n\nÉVOLUTIONS IMPORTANTES\nLes générations ont évolué en matière d'écran, de caméra, de biométrie, de connectique, de performances et d'organisation interne. L'iPhone X marque notamment l'arrivée de Face ID sur cette gamme et d'un écran OLED. L'iPhone XR et l'iPhone 11 standard utilisent un écran LCD, tandis que plusieurs modèles Pro de ces générations sont OLED.\n\nATTENTION AUX VARIANTES\nUn modèle standard, un Pro et un Pro Max d'une même génération ne doivent pas être considérés comme identiques. Les dimensions, modules photo, écrans et pièces internes peuvent différer.\n\nMÉTHODE\nUtiliser une documentation technique fiable pour le modèle exact plutôt que de se fier uniquement à son apparence.`),
      lesson("m02-02", "Identifier précisément un modèle", `POURQUOI L'IDENTIFICATION EST IMPORTANTE\nUne erreur d'identification peut conduire à commander un écran, une batterie ou une nappe incompatible. Le nom commercial seul n'est pas toujours suffisant.\n\nINFORMATIONS À RELEVER\n• Nom du modèle.\n• Numéro de modèle et référence matérielle.\n• Variante : standard, mini, Plus, Pro ou Pro Max.\n• Région ou variante lorsque cela influence la pièce.\n• Informations demandées par le fournisseur.\n\nSUR UN IPHONE FONCTIONNEL\nLes informations sont généralement accessibles dans Réglages > Général > Informations. Le numéro de modèle peut être sélectionné pour afficher la référence correspondante selon la version d'iOS.\n\nSI LE TÉLÉPHONE NE DÉMARRE PAS\nNe pas deviner. Utiliser les marquages disponibles, les informations du dossier d'achat et une base de données fiable. Si l'identification reste incertaine, suspendre la commande.\n\nÀ RETENIR\nToujours confirmer le modèle et la variante avant d'acheter une pièce.`),
      lesson("m02-03", "Écrans, connecteurs et différences entre générations", `TECHNOLOGIES D'AFFICHAGE\nLes anciennes générations comportent plusieurs écrans LCD. L'OLED apparaît sur l'iPhone X et se retrouve sur de nombreux modèles ultérieurs, mais certaines versions standard ont conservé le LCD pendant plusieurs générations. Vérifier chaque modèle.\n\nCONNECTIQUE\nLes iPhone 7 à 14 utilisent Lightning. La gamme iPhone 15 adopte USB-C. Les changements de connecteur impliquent des pièces et des caractéristiques différentes.\n\nCAMÉRAS ET CAPTEURS\nLe nombre et les fonctions des caméras varient selon les modèles. Les versions Pro peuvent intégrer des modules supplémentaires et des systèmes de caméra différents. Les éléments TrueDepth et biométriques nécessitent une attention particulière.\n\nCOMPATIBILITÉ\nDeux écrans qui se ressemblent ne sont pas forcément interchangeables. Les dimensions, connecteurs, nappes, capteurs et caractéristiques logicielles doivent correspondre.\n\nEXERCICE\nUn client demande un écran pour iPhone 13 Pro Max. Une annonce propose un écran iPhone 13 Pro. Faut-il le commander ? Non : la pièce doit être explicitement compatible avec le 13 Pro Max.`),
      lesson("m02-04", "Créer une fiche technique par modèle", `UNE BASE DE DONNÉES UTILE\nPour chaque modèle, conserver une fiche avec : nom exact, référence, dimensions, technologie d'écran, connecteur de charge, configuration caméra, type de biométrie, références des pièces compatibles et source de vérification.\n\nFIABILITÉ DES INFORMATIONS\nNoter la date de consultation et la source. Les catalogues fournisseurs peuvent contenir des erreurs ou utiliser des appellations commerciales différentes. Comparer plusieurs sources lorsque la compatibilité est incertaine.\n\nEXERCICE\nCréer une fiche pour un modèle au choix. Ne pas remplir une donnée par supposition : indiquer « à vérifier » si la documentation n'est pas disponible.\n\nÀ RETENIR\nUne base de données bien tenue réduit les erreurs de commande et facilite le travail de l'atelier.`)
    ]
  },
  {
    id: "m03", title: "Module 03 — Les composants internes d'un iPhone", premium: true,
    lessons: [
      lesson("m03-01", "Architecture générale et carte mère", `ARCHITECTURE\nUn iPhone réunit des composants mécaniques, électroniques et logiciels. La carte mère communique avec l'écran, la batterie, les caméras, les capteurs, les antennes et les éléments audio.\n\nCARTE MÈRE\nElle accueille le processeur, des circuits de gestion de l'alimentation, des contrôleurs et des composants de communication. L'organisation exacte varie selon la génération.\n\nPROCESSEUR ET MÉMOIRE\nLe processeur exécute les instructions. La mémoire vive conserve temporairement les données nécessaires aux tâches en cours. Le stockage conserve le système et les données de l'utilisateur.\n\nPANNE ÉLECTRONIQUE\nUn défaut sur la carte mère peut provoquer plusieurs symptômes : absence de démarrage, instabilité, problème de charge ou perte de communication. Le remplacement d'une pièce périphérique ne résout pas nécessairement une panne de carte mère.`),
      lesson("m03-02", "Nappes, connecteurs et alimentation", `NAPPES\nLes nappes sont des circuits souples qui relient différents composants. Elles transportent des signaux et, selon leur conception, des connexions d'alimentation.\n\nCONNECTEURS\nLes connecteurs assurent une liaison électrique entre les éléments. Ils sont fragiles et doivent être identifiés correctement. Une connexion mal établie peut produire un défaut intermittent ou une fonction absente.\n\nALIMENTATION\nLes circuits de gestion distribuent et régulent l'énergie nécessaire aux différents éléments. Un problème d'alimentation peut se manifester de plusieurs façons et demande un diagnostic méthodique.\n\nBONNE PRATIQUE\nNe jamais forcer un connecteur, improviser une réparation ou intervenir sur un circuit sans formation et équipement adaptés. Les opérations avancées doivent être confiées à un technicien qualifié.`),
      lesson("m03-03", "Capteurs, caméras et composants audio", `CAPTEURS\nSelon le modèle, l'iPhone utilise des capteurs de proximité, de luminosité, un accéléromètre, un gyroscope et d'autres éléments. Ils permettent au système de connaître l'orientation, le mouvement ou certaines conditions d'utilisation.\n\nCAMÉRAS\nLes modules peuvent intégrer capteur d'image, optique, mise au point et stabilisation. Les configurations varient entre versions standard et Pro.\n\nAUDIO\nLes microphones captent le son. Les haut-parleurs et l'écouteur interne le restituent. Un défaut audio doit être localisé : appel, haut-parleur, enregistrement ou lecture peuvent utiliser des chemins différents.\n\nBIOMÉTRIE\nTouch ID repose sur un capteur d'empreintes. Face ID repose sur le système TrueDepth. Les éléments biométriques sont liés à des mécanismes de sécurité et ne doivent pas être traités comme des pièces universelles.`),
      lesson("m03-04", "Comprendre les interactions entre composants", `UN SYMPTÔME, PLUSIEURS CAUSES\nUn écran noir peut venir de l'écran, d'une connexion, de l'alimentation ou d'une panne plus générale. Une absence de charge peut venir du câble, du connecteur, de la batterie ou de circuits internes.\n\nRAISONNEMENT\nÉtablir la liste des fonctions affectées et de celles qui restent opérationnelles. Comparer les symptômes, consulter la documentation du modèle et éviter de conclure à partir d'un seul indice.\n\nÉTUDE DE CAS\nUn téléphone démarre, mais la caméra arrière et le flash ne fonctionnent plus. Il faut noter les symptômes, vérifier le comportement logiciel et rechercher si les fonctions sont liées à un même module ou à une connexion. Ne pas commander une pièce avant d'avoir confirmé l'hypothèse.\n\nÀ RETENIR\nLa connaissance de l'architecture permet de poser de meilleures hypothèses, mais ne remplace pas un diagnostic confirmé.`)
    ]
  },
  {
    id: "m04", title: "Module 04 — Le matériel et les équipements du réparateur", premium: true,
    lessons: [
      lesson("m04-01", "Organiser un espace de travail", `UN ATELIER ADAPTÉ\nL'espace de travail doit être propre, stable, bien éclairé et rangé. Les appareils des clients doivent être identifiés et séparés. Les petites pièces doivent être conservées dans des compartiments étiquetés.\n\nPROTECTION\nLes composants électroniques peuvent être sensibles aux décharges électrostatiques. Utiliser les moyens de protection adaptés à l'environnement et aux recommandations du matériel.\n\nORGANISATION\nPrévoir une zone de réception, une zone de diagnostic, une zone de travail et un espace de stockage sécurisé. Éviter de mélanger plusieurs dossiers sur le même espace sans identification.`),
      lesson("m04-02", "Familles d'outils et usages", `OUTILS DE VISSAGE\nIls doivent correspondre exactement aux vis et aux spécifications du modèle. Un embout inadapté peut endommager une tête de vis.\n\nOUTILS DE MANIPULATION\nIls servent à tenir, déplacer ou organiser de petites pièces. Leur qualité et leur état doivent être contrôlés.\n\nOUTILS DE CONTRÔLE\nUn multimètre permet de mesurer certaines grandeurs électriques. Les équipements de test peuvent aider à vérifier des composants ou des fonctions. Aucun outil ne remplace à lui seul une méthode de diagnostic.\n\nSÉLECTION\nAcheter du matériel adapté aux réparations réellement proposées et apprendre à l'utiliser avant toute intervention sur un appareil client.`),
      lesson("m04-03", "Équipements de diagnostic et équipements avancés", `DIAGNOSTIC\nSelon les besoins, un atelier peut utiliser multimètre, équipement de test, ordinateur et documentation technique. Les mesures doivent être interprétées dans le contexte du modèle et du symptôme.\n\nÉQUIPEMENTS AVANCÉS\nLa microsoudure et les interventions sur carte mère peuvent demander microscope, station spécialisée et instruments de contrôle. Leur utilisation nécessite une formation approfondie.\n\nLIMITES\nPosséder un équipement ne signifie pas être qualifié pour toutes les opérations. Si la réparation dépasse les compétences ou les conditions de sécurité disponibles, il faut la confier à un spécialiste.`),
      lesson("m04-04", "Entretien et gestion du matériel", `ENTRETIEN\nInspecter régulièrement l'état des outils, câbles et équipements. Nettoyer et ranger selon les recommandations du fabricant. Mettre de côté tout outil endommagé.\n\nINVENTAIRE\nTenir une liste du matériel, de sa date d'achat, de son état et des consommables nécessaires. Prévoir le remplacement des éléments usés.\n\nEXERCICE\nCréer une liste d'équipements en trois catégories : indispensable à l'organisation, diagnostic de base, équipement avancé nécessitant une formation.`)
    ]
  },
  {
    id: "m05", title: "Module 05 — Acheter des iPhone à réparer", premium: true,
    lessons: [
      lesson("m05-01", "Évaluer un appareil avant l'achat", `PRINCIPE\nUn prix bas ne garantit pas une bonne affaire. Il faut évaluer le modèle, l'état, les fonctions disponibles, les pièces nécessaires, les risques et la valeur de revente réaliste.\n\nINSPECTION\nRelever les dommages visibles : vitre, châssis, lentilles, traces de choc ou déformation. Demander au vendeur une description précise et des informations sur les défauts connus.\n\nFONCTIONS\nLorsque cela est possible et autorisé, vérifier démarrage, affichage, tactile, charge, caméras, audio, réseau et biométrie. Si l'appareil ne peut pas être testé, intégrer cette incertitude dans la décision et le prix.`),
      lesson("m05-02", "Vérifier la provenance et le verrouillage", `PROVENANCE\nAcheter auprès d'une personne autorisée à vendre l'appareil. Demander une preuve d'achat ou une trace écrite de la transaction lorsque cela est possible.\n\nVERROUILLAGE D'ACTIVATION\nUn iPhone associé au compte d'un ancien propriétaire peut rester inutilisable pour l'acheteur. Le vendeur doit retirer l'appareil de son compte et permettre son activation légitime. Ne pas acheter en supposant qu'un verrouillage pourra être contourné.\n\nAUTRES CONTRÔLES\nVérifier les restrictions signalées, la cohérence du modèle et les informations fournies. En cas d'origine douteuse, refuser la transaction.`),
      lesson("m05-03", "Calculer le coût et la rentabilité", `COÛT TOTAL\nInclure le prix d'achat, les pièces, la livraison, les consommables, les frais de vente, le temps de travail et une réserve pour les défauts imprévus.\n\nEXEMPLE\nAchat : 50 €. Écran : 30 €. Livraison : 5 €. Consommables : 3 €. Coût direct connu : 88 €. Si la revente envisagée est de 130 €, la différence est de 42 € avant les autres frais et obligations. Ce n'est pas automatiquement le bénéfice net.\n\nDÉCISION\nComparer le coût complet à une valeur de revente réaliste. Prévoir une marge de sécurité si des défauts cachés sont possibles.`),
      lesson("m05-04", "Savoir refuser une mauvaise affaire", `SIGNES D'ALERTE\n• Provenance incertaine.\n• Verrouillage d'activation non retiré.\n• Vendeur qui refuse les vérifications raisonnables.\n• Châssis fortement déformé.\n• Dommages importants ou traces d'humidité.\n• Batterie présentant des signes de danger.\n• Panne électronique impossible à évaluer.\n\nDÉCISION\nIl est professionnel de refuser un appareil lorsque les risques dépassent les compétences, les moyens disponibles ou la rentabilité raisonnable. Ne pas acheter un appareil suspect ou potentiellement volé.`)
    ]
  },
  {
    id: "m06", title: "Module 06 — Les pannes courantes sur iPhone", premium: true,
    lessons: [
      lesson("m06-01", "Pannes d'écran et d'affichage", `SYMPTÔMES\nVitre fissurée, image noire, lignes, taches, scintillement, luminosité irrégulière ou tactile partiellement inactif.\n\nDISTINCTIONS\nLa vitre est la surface extérieure. La dalle produit l'image. Le tactile détecte les contacts. Une panne de l'un ne prouve pas automatiquement la défaillance des autres.\n\nDIAGNOSTIC\nNoter les zones touchées, le comportement de l'image, le fonctionnement tactile et les circonstances d'apparition. Un écran noir peut également provenir d'un problème de connexion ou d'alimentation.`),
      lesson("m06-02", "Pannes de batterie et d'alimentation", `SYMPTÔMES\nAutonomie réduite, extinction inattendue, charge irrégulière ou message de maintenance.\n\nPISTES\nLa batterie peut être vieillissante, mais les applications, la température, le système ou un défaut électronique peuvent aussi influencer le comportement.\n\nSÉCURITÉ\nUne batterie gonflée, perforée, déformée ou anormalement chaude nécessite l'arrêt de l'intervention et une prise en charge qualifiée. Ne pas tenter une manipulation improvisée.`),
      lesson("m06-03", "Pannes de charge, audio et caméra", `CHARGE\nUn défaut peut venir du câble, de l'adaptateur, du connecteur, de la batterie ou d'un circuit. Vérifier les éléments externes connus comme fonctionnels avant de conclure à une panne interne.\n\nAUDIO\nDistinguer écouteur interne, haut-parleur et microphones. Un problème pendant un appel n'est pas nécessairement le même qu'un problème d'enregistrement vidéo.\n\nCAMÉRA\nUne image noire, une mise au point défectueuse ou une stabilisation anormale peut venir du module, d'une connexion ou du logiciel. Identifier la caméra concernée et le modèle exact.`),
      lesson("m06-04", "Pannes réseau et problèmes logiciels", `RÉSEAU\nAbsence de réseau, Wi-Fi instable ou Bluetooth indisponible peuvent avoir des origines logicielles, opérateur, réglages ou matérielles.\n\nLOGICIEL\nUne application qui plante, un ralentissement ou un problème après mise à jour ne prouve pas une panne matérielle. Relever la version du système, le contexte et la fréquence du problème.\n\nMÉTHODE\nClasser le symptôme, identifier les conditions d'apparition et ne pas commander de pièce avant d'avoir écarté les causes simples et documentées.`)
    ]
  },
  {
    id: "m07", title: "Module 07 — Le diagnostic professionnel", premium: true,
    lessons: [
      lesson("m07-01", "Suivre une méthode de diagnostic", `ÉTAPES\n1. Écouter le client.\n2. Identifier le modèle exact.\n3. Examiner l'extérieur.\n4. Relever les fonctions opérationnelles.\n5. Décrire précisément les symptômes.\n6. Formuler des hypothèses.\n7. Effectuer des contrôles adaptés.\n8. Présenter un résultat et un devis.\n\nUn diagnostic doit être logique, documenté et compréhensible. Ne pas présenter une hypothèse comme une certitude.`),
      lesson("m07-02", "Établir l'état initial et la fiche de dépôt", `FICHE D'ENTRÉE\nIndiquer le numéro de dossier, le modèle, la date, le problème déclaré, l'état du châssis, l'état de l'écran, les fonctions testées et les accessoires confiés.\n\nDOCUMENTATION\nAvec l'accord du client, des photos de l'état extérieur peuvent compléter le dossier. Noter les défauts préexistants et les fonctions impossibles à tester.\n\nCONFIDENTIALITÉ\nNe recueillir que les données nécessaires. Ne pas consulter les contenus personnels du téléphone.`),
      lesson("m07-03", "Construire et vérifier des hypothèses", `EXEMPLE : REDÉMARRAGES\nLes causes possibles peuvent inclure logiciel, batterie, connexion, composant périphérique ou carte mère. Le symptôme seul ne permet pas de choisir une pièce.\n\nRAISONNEMENT\nClasser les hypothèses selon les symptômes et les contrôles disponibles. Utiliser une documentation fiable. Écarter progressivement les causes possibles sans réaliser de manipulation risquée.\n\nLIMITES\nSi le défaut est intermittent ou dépasse les moyens de l'atelier, expliquer l'incertitude et orienter vers un spécialiste.`),
      lesson("m07-04", "Rédiger un compte rendu et un devis", `COMPTE RENDU\n• Problème déclaré par le client.\n• Constat réellement observé.\n• Hypothèse ou diagnostic confirmé.\n• Intervention proposée.\n• Pièces et coûts estimés.\n• Limites et risques connus.\n• Tests à réaliser après intervention.\n\nDEVIS\nLe client doit comprendre ce qui est proposé et donner son accord avant le travail payant. Si le diagnostic évolue ou si un coût supplémentaire apparaît, demander un nouvel accord.`)
    ]
  },
  {
    id: "m08", title: "Module 08 — Les écrans d'iPhone", premium: true,
    lessons: [
      lesson("m08-01", "Comprendre la composition d'un écran", `UN ENSEMBLE DE PLUSIEURS ÉLÉMENTS\nUn écran peut comprendre une vitre extérieure, une dalle d'affichage, une couche tactile, des nappes et des éléments associés selon le modèle.\n\nDALLE\nElle produit l'image visible. Le LCD utilise un rétroéclairage ; l'OLED utilise des pixels capables de produire leur propre lumière.\n\nTACTILE\nIl détecte les contacts du doigt. L'affichage peut fonctionner alors que le tactile est défaillant, et inversement.\n\nNAPPES\nElles relient l'ensemble écran au téléphone. Les connecteurs et nappes sont propres à la conception de chaque modèle.`),
      lesson("m08-02", "Comparer LCD et OLED", `LCD\nLa technologie LCD utilise une source lumineuse située derrière la dalle. Les cristaux liquides modulent la lumière pour produire l'image. Les noirs sont généralement moins profonds que sur OLED.\n\nOLED\nChaque pixel peut produire sa propre lumière. Un pixel noir peut être éteint, ce qui permet des noirs très profonds et un contraste élevé.\n\nQUALITÉ\nLa technologie seule ne garantit pas la qualité. La calibration, les matériaux, la luminosité, la précision tactile, la fabrication et la compatibilité comptent également.\n\nREPÈRES\nL'iPhone 7 et l'iPhone 8 sont LCD. L'iPhone X et XS sont OLED ; le XR est LCD. L'iPhone 11 standard est LCD, tandis que les 11 Pro sont OLED. De nombreuses générations ultérieures utilisent OLED, mais vérifier chaque variante.`),
      lesson("m08-03", "Comprendre les catégories de pièces", `ORIGINE ET RECONDITIONNEMENT\nUne pièce d'origine usagée peut avoir été testée ou remise en état. Il faut connaître son historique et l'état de la dalle. Le terme reconditionné ne garantit pas une qualité uniforme.\n\nPIÈCES COMPATIBLES\nElles sont fabriquées par des tiers. Leur qualité peut varier en luminosité, couleurs, tactile, consommation et durée de vie.\n\nAPPELLATIONS COMMERCIALES\nStandard, Premium, Incell, OLED souple ou rigide sont des termes utilisés par les fournisseurs. Ils ne constituent pas une certification universelle. Demander les caractéristiques réelles, la provenance, la garantie et les conditions de retour.`),
      lesson("m08-04", "Compatibilité, fonctions associées et contrôle qualité", `COMPATIBILITÉ\nVérifier le modèle exact, la variante, les dimensions, les connecteurs, les nappes et les caractéristiques d'affichage. Ne jamais se fier uniquement à une ressemblance visuelle.\n\nFONCTIONS ASSOCIÉES\nTrue Tone adapte la balance des blancs. Face ID dépend du système TrueDepth. Des capteurs et éléments situés près de l'écran peuvent être concernés par une intervention. Les restrictions de configuration varient selon le modèle et iOS.\n\nCONTRÔLE\nVérifier l'image, les couleurs, la luminosité, le tactile sur toute la surface, la caméra avant, les capteurs, l'écouteur et les fonctions biométriques pertinentes. Vérifier également l'alignement et la finition.\n\nÉTANCHÉITÉ\nAprès ouverture, l'étanchéité d'origine ne doit jamais être considérée comme automatiquement garantie.`),
      lesson("m08-05", "Étude de cas : écran fissuré", `SITUATION\nUn iPhone présente une vitre fissurée. L'image reste visible et le tactile semble fonctionner.\n\nANALYSE\nDocumenter l'état initial, vérifier les fonctions, identifier le modèle exact et déterminer l'étendue des dommages. Ne pas supposer que seule la vitre est touchée.\n\nDÉCISION\nComparer les solutions réellement disponibles et expliquer au client la différence entre remplacement complet et éventuel reconditionnement spécialisé. Ne pas promettre un résultat avant d'avoir confirmé la faisabilité et la qualité de la pièce.`)
    ]
  },
  {
    id: "m09", title: "Module 09 — Les batteries d'iPhone", premium: true,
    lessons: [
      lesson("m09-01", "Fonctionnement des batteries lithium-ion", `PRINCIPE\nLes iPhone utilisent des batteries lithium-ion qui stockent puis restituent de l'énergie électrique. Leur capacité et leurs performances évoluent avec l'âge, les cycles et les conditions d'utilisation.\n\nVIEILLISSEMENT\nLa chaleur, le temps et les habitudes d'utilisation peuvent accélérer la dégradation. Une batterie peut conserver une charge mais offrir une autonomie plus faible qu'à l'origine.\n\nINDICATEURS\nLes informations iOS donnent des indications utiles, mais elles ne remplacent pas un diagnostic complet de l'appareil.`),
      lesson("m09-02", "Comprendre capacité maximale et cycles", `CAPACITÉ MAXIMALE\nLa capacité maximale affichée dans iOS est une estimation de la capacité actuelle par rapport à celle d'une batterie neuve. Elle ne décrit pas à elle seule tous les aspects de l'état de la batterie.\n\nCYCLE\nUn cycle correspond à l'utilisation cumulée d'une quantité d'énergie équivalente à 100 % de la capacité. Il n'est pas nécessaire de passer de 100 % à 0 % en une seule fois pour constituer un cycle.\n\nINTERPRÉTATION\nComparer l'indicateur avec les symptômes : autonomie, arrêts inattendus, comportement de charge et conditions d'utilisation.`),
      lesson("m09-03", "Diagnostiquer une autonomie faible", `SYMPTÔMES\nAutonomie réduite, arrêts inattendus, charge inhabituelle ou message de maintenance.\n\nAUTRES CAUSES\nLes applications, les réglages, le réseau, la température et les processus logiciels peuvent influencer l'autonomie. Une capacité maximale correcte n'exclut pas tout problème, et une capacité réduite ne prouve pas que la batterie est l'unique cause du symptôme.\n\nMÉTHODE\nRecueillir les informations iOS disponibles, les habitudes d'utilisation et les circonstances du problème. Éviter de commander une batterie sans diagnostic.`),
      lesson("m09-04", "Pièces, reconnaissance et sécurité", `CHOISIR UNE PIÈCE\nVérifier référence, provenance, qualité, capacité annoncée, garantie et réputation du fournisseur. Une capacité annoncée très élevée n'est pas une preuve de qualité.\n\nINFORMATIONS IOS\nSelon le modèle, la version du système et la provenance de la pièce, iOS peut afficher des informations ou avertissements relatifs à la batterie. Ne pas promettre que toutes les informations seront identiques à celles d'une pièce d'origine.\n\nSÉCURITÉ\nUne batterie gonflée, perforée, déformée, anormalement chaude ou dégageant une odeur inhabituelle doit être considérée comme potentiellement dangereuse. Ne pas la percer, la plier, la comprimer, la chauffer ou poursuivre une manipulation improvisée. Arrêter et faire intervenir une personne qualifiée.\n\nCONTRÔLE FINAL\nVérifier la détection, les informations disponibles, le comportement de charge et la stabilité de l'appareil selon les procédures adaptées.`)
    ]
  },
  {
    id: "m10", title: "Module 10 — Les autres composants et leurs pannes", premium: true,
    lessons: [
      lesson("m10-01", "Caméras et modules photo", `CONFIGURATION\nSelon le modèle, un iPhone peut comporter une caméra principale, un ultra grand-angle, un téléobjectif et une caméra avant. Les versions Pro peuvent intégrer des modules supplémentaires.\n\nSYMPTÔMES\nImage noire, mise au point incorrecte, vibration, stabilisation anormale ou module non détecté.\n\nDIAGNOSTIC\nIdentifier la caméra concernée, noter les conditions d'apparition et comparer le comportement dans plusieurs usages. Une panne logicielle ou une connexion peut imiter une défaillance du module.`),
      lesson("m10-02", "Microphones, écouteur et haut-parleurs", `MICROPHONES\nPlusieurs microphones peuvent être présents et utilisés différemment selon les appels, vidéos et enregistrements.\n\nÉCOUTEUR ET HAUT-PARLEUR\nL'écouteur interne sert aux appels à l'oreille. Le haut-parleur principal sert à la diffusion sonore. Le comportement doit être testé dans plusieurs contextes.\n\nSYMPTÔMES\nSon faible, absence de son, voix inaudible, enregistrement étouffé ou coupures. Les causes possibles incluent réglages, application, obstruction, connexion ou composant défectueux.`),
      lesson("m10-03", "Connecteurs, boutons et nappes", `CONNECTEURS\nLightning équipe les générations concernées jusqu'à la gamme iPhone 14 ; la gamme iPhone 15 adopte USB-C. Le connecteur sert à la recharge et, selon l'appareil, au transfert de données.\n\nBOUTONS\nLes boutons commandent le volume, le verrouillage et certaines fonctions système. Leur fonctionnement peut dépendre de mécanismes physiques et de nappes.\n\nDIAGNOSTIC\nDistinguer un défaut mécanique, logiciel, de connexion ou électronique. Ne pas commander une nappe ou un connecteur sans identifier la référence exacte.`),
      lesson("m10-04", "Antennes et connectivité sans fil", `FONCTIONS\nLes antennes participent aux communications mobiles, Wi-Fi, Bluetooth et autres technologies selon le modèle.\n\nSYMPTÔMES\nAbsence de réseau, réception faible, Wi-Fi instable ou Bluetooth indisponible. Ces symptômes peuvent venir des réglages, de l'opérateur, de l'environnement ou du matériel.\n\nMÉTHODE\nVérifier les conditions réseau et les réglages avant de suspecter une antenne. Documenter les tests et orienter vers un spécialiste si le diagnostic nécessite une intervention électronique avancée.`)
    ]
  },
  {
    id: "m11", title: "Module 11 — Méthodes et bonnes pratiques de réparation", premium: true,
    lessons: [
      lesson("m11-01", "Préparer une intervention", `AVANT DE COMMENCER\nIdentifier l'appareil, recueillir le problème, relever l'état initial, confirmer la disponibilité de la pièce et présenter un devis. Obtenir l'accord du client avant une intervention payante.\n\nDOSSIER\nAttribuer un numéro de dossier et conserver les informations utiles à la traçabilité. Noter les fonctions qui n'ont pas pu être testées.\n\nLIMITES\nSi la pièce ou la procédure n'est pas confirmée, ne pas improviser. Reporter l'intervention ou demander l'avis d'un technicien qualifié.`),
      lesson("m11-02", "Organisation des pièces et traçabilité", `RANGEMENT\nIdentifier les pièces par modèle, référence, fournisseur et état. Ne pas mélanger les vis ou petits éléments de plusieurs appareils.\n\nFOURNISSEURS\nÉvaluer qualité, description, compatibilité, garantie, délai et service après-vente. Conserver factures et références.\n\nPIÈCE DÉFECTUEUSE\nIsoler et identifier les pièces retournées ou suspectes. Documenter le défaut afin d'éviter de les réutiliser par erreur.`),
      lesson("m11-03", "Confidentialité et relation client", `DONNÉES PERSONNELLES\nUn téléphone peut contenir des photos, messages, comptes et informations sensibles. Ne consulter que ce qui est nécessaire et autorisé. Ne pas demander les mots de passe personnels du client.\n\nCOMMUNICATION\nExpliquer les étapes, les coûts, les délais et les limites. Informer le client si le diagnostic change ou si une dépense supplémentaire devient nécessaire.\n\nERREUR\nSi un problème survient, arrêter, documenter les faits et informer le client. Ne jamais dissimuler un dommage.`),
      lesson("m11-04", "Créer une fiche de suivi", `CHAMPS RECOMMANDÉS\n• Numéro de dossier.\n• Modèle et référence.\n• Date de dépôt.\n• Problème déclaré.\n• État initial.\n• Diagnostic.\n• Pièces et fournisseurs.\n• Intervention réalisée.\n• Tests effectués.\n• Date de restitution.\n\nUTILITÉ\nLa fiche facilite la traçabilité, le suivi après réparation, la gestion des retours et la compréhension de l'historique de l'appareil.`)
    ]
  },
  {
    id: "m12", title: "Module 12 — Remontage et contrôles après réparation", premium: true,
    lessons: [
      lesson("m12-01", "Pourquoi le contrôle final est indispensable", `Une réparation ne se termine pas lorsque le composant semble installé. Le téléphone doit être contrôlé afin de vérifier les fonctions concernées et de repérer d'éventuels défauts apparus pendant l'intervention.\n\nLe contrôle doit être adapté au modèle et à la réparation. Il doit comparer les résultats à l'état initial et être consigné dans le dossier.`),
      lesson("m12-02", "Établir une liste de tests fonctionnels", `SELON LA RÉPARATION, VÉRIFIER\n• Démarrage et stabilité.\n• Affichage et tactile.\n• Caméras avant et arrière.\n• Microphones et haut-parleurs.\n• Boutons.\n• Charge.\n• Réseau, Wi-Fi et Bluetooth.\n• Face ID ou Touch ID lorsque pertinent.\n• Capteurs concernés.\n\nNe pas déclarer une fonction testée si elle ne l'a pas réellement été. Noter les fonctions impossibles à vérifier et en informer le client.`),
      lesson("m12-03", "Contrôles physiques et finition", `VÉRIFICATIONS\nExaminer l'alignement, l'absence de jeu anormal, la finition, la propreté extérieure et l'état du châssis. Toute anomalie doit être documentée.\n\nÉTANCHÉITÉ\nL'ouverture d'un appareil peut compromettre les conditions d'étanchéité d'origine. Même si un joint adapté est utilisé, ne pas promettre une résistance à l'eau identique à celle d'un appareil neuf sans procédure de test appropriée.`),
      lesson("m12-04", "Restitution et service après-vente", `RESTITUTION\nExpliquer la réparation, les pièces utilisées, les tests effectués, les éventuelles limites et les conditions de garantie. Remettre les documents nécessaires.\n\nRÉCLAMATION\nÉcouter le client, retrouver le dossier, reproduire le symptôme si possible et comparer avec l'état initial. Traiter la demande conformément aux engagements et aux garanties applicables.\n\nTRANSPARENCE\nNe pas affirmer qu'une réparation est totalement réussie si une fonction importante reste défaillante.`)
    ]
  },
  {
    id: "m13", title: "Module 13 — Rentabilité et gestion d'une activité", premium: true,
    lessons: [
      lesson("m13-01", "Calculer le coût réel d'une réparation", `ÉLÉMENTS À COMPTER\nPrix de la pièce, livraison, consommables, temps de travail, frais de fonctionnement, frais de paiement, éventuels retours et service après-vente.\n\nEXEMPLE\nPièce : 35 €. Livraison : 5 €. Consommables : 2 €. Coût direct connu : 42 €. Si le client paie 75 €, la différence est de 33 € avant les autres frais, cotisations et obligations.\n\nNe pas confondre chiffre d'affaires, marge et bénéfice net.`),
      lesson("m13-02", "Construire un devis clair", `UN DEVIS DOIT ÊTRE COMPRÉHENSIBLE\nIl peut préciser l'identité professionnelle requise, le modèle, le problème constaté, la prestation, les pièces, la main-d'œuvre, les frais, le prix total, les délais et les conditions applicables.\n\nACCORD\nObtenir l'accord du client avant de commencer. Si le diagnostic évolue et modifie le prix, présenter une nouvelle proposition et obtenir un nouvel accord.\n\nLes obligations exactes dépendent du statut et de la situation de l'activité.`),
      lesson("m13-03", "Choisir ses fournisseurs et gérer les stocks", `COMPARER\nPrix, qualité, références, compatibilité, garantie, délai, retours et réputation. Une pièce très bon marché peut coûter plus cher si elle entraîne des retours fréquents.\n\nSTOCK\nUn stock trop important immobilise de l'argent. Un stock insuffisant retarde les réparations. Suivre références, quantités, dates d'achat, fournisseurs et pièces défectueuses.\n\nDÉMARRAGE\nCommencer avec une organisation simple et acheter selon la demande réelle plutôt que de multiplier les références sans besoin.`),
      lesson("m13-04", "Obligations et cadre professionnel", `Une activité en France doit respecter les règles correspondant à son statut : déclaration, facturation, comptabilité, garanties, information du consommateur et protection des données. Les ventes à distance peuvent entraîner des obligations supplémentaires.\n\nAvant de lancer une activité, vérifier les règles à jour auprès des organismes compétents. Les conditions de création et de gestion par un mineur sont particulières et doivent être vérifiées avec le représentant légal et les organismes concernés.\n\nCette leçon est une introduction et ne remplace pas un conseil juridique ou comptable.`)
    ]
  },
  {
    id: "m14", title: "Module 14 — Mise en pratique et études de cas", premium: true,
    lessons: [
      lesson("m14-01", "Cas pratique : iPhone avec écran fissuré", `SITUATION\nUn client apporte un iPhone 12. La vitre est fissurée, l'image reste visible et le tactile semble fonctionner.\n\nTRAVAIL\n1. Relever le modèle exact et la variante.\n2. Documenter l'état initial.\n3. Tester les fonctions pertinentes.\n4. Identifier les caractéristiques d'écran compatibles.\n5. Comparer les pièces disponibles et leur garantie.\n6. Préparer un devis.\n7. Définir les contrôles après intervention.\n\nCORRECTION ATTENDUE\nNe pas conclure que seule la vitre est touchée sans examen. Ne pas commander une pièce sur la seule base du nom « iPhone 12 » sans confirmer la variante et la référence.`),
      lesson("m14-02", "Cas pratique : autonomie faible", `SITUATION\nUn iPhone 11 présente une autonomie très faible, mais fonctionne normalement.\n\nTRAVAIL\nRelever l'état de batterie disponible dans iOS, les habitudes d'utilisation, les applications actives, les conditions thermiques et les circonstances du problème.\n\nCORRECTION ATTENDUE\nLa batterie est une hypothèse, pas une certitude. Les usages, réglages et problèmes logiciels peuvent aussi influencer l'autonomie. Présenter les limites du diagnostic avant de proposer un remplacement.`),
      lesson("m14-03", "Cas pratique : iPhone qui ne charge plus", `SITUATION\nUn iPhone 15 ne semble plus charger.\n\nTRAVAIL\nIdentifier le connecteur USB-C, recueillir les circonstances, vérifier les accessoires connus comme fonctionnels et examiner les symptômes sans effectuer de manipulation risquée.\n\nCORRECTION ATTENDUE\nLes causes possibles comprennent câble, adaptateur, connecteur, batterie et circuits internes. Ne pas commander directement un connecteur sans avoir établi un diagnostic.`),
      lesson("m14-04", "Cas pratique : achat d'un appareil endommagé", `SITUATION\nUn iPhone 13 est proposé à 70 €. L'écran annoncé coûte 40 € et la livraison 5 €. La valeur de revente envisagée est de 150 €.\n\nCALCUL\nCoût connu : 70 + 40 + 5 = 115 €. Différence avec la revente envisagée : 35 €. Ce montant ne constitue pas un bénéfice net.\n\nVÉRIFICATIONS\nProvenance, verrouillage d'activation, état, fonctions, défauts cachés, disponibilité de la pièce et frais supplémentaires. Refuser si l'origine est douteuse ou si les risques sont trop élevés.`),
      lesson("m14-05", "Cas pratique : réclamation après réparation", `SITUATION\nUn client revient et indique que la luminosité de son écran lui semble différente après remplacement.\n\nMÉTHODE\nÉcouter, consulter la fiche initiale, identifier la référence installée, vérifier les réglages et comparer le comportement dans des conditions cohérentes.\n\nRÉSULTAT\nExpliquer les constatations sans rejeter automatiquement la faute sur le client. Appliquer les conditions de garantie et proposer une solution adaptée.`),
      lesson("m14-06", "Examen final : établir un dossier complet", `SITUATION\nUn iPhone 13 Pro présente une autonomie réduite, un problème intermittent de caméra et une vitre arrière endommagée.\n\nDOSSIER À RÉDIGER\n1. Identification précise de l'appareil.\n2. Problèmes déclarés.\n3. État initial et fonctions testées.\n4. Hypothèses séparées pour chaque symptôme.\n5. Contrôles nécessaires.\n6. Réparations envisageables.\n7. Coûts estimés et devis.\n8. Limites et risques.\n9. Tests finaux et compte rendu.\n\nCRITÈRES DE RÉUSSITE\nL'élève distingue les trois problèmes, ne suppose pas qu'ils ont une cause unique, respecte la sécurité, vérifie les références des pièces et explique clairement les limites de son diagnostic.\n\nLa réussite de cette évaluation théorique ne constitue pas une certification professionnelle et ne remplace pas une pratique encadrée en atelier.`)
    ]
  }
];
// ---------- FIN DU CONTENU ----------
 
const SECRET = process.env.SESSION_SECRET;
const sign = (v) => crypto.createHmac("sha256", SECRET).update(v).digest("base64url");
const safeEq = (a, b) => a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const cookie = (n, v, age) => `${n}=${v}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${age}`;
const json = (d, status = 200) => new Response(JSON.stringify(d), { status, headers: { "content-type": "application/json" } });
const list = (v) => (v || "").split(",").map((c) => c.trim()).filter(Boolean);
const fresh = () => ({ level: null, paid: false, done: [], last: null, tries: 0, createdAt: Date.now() });
 
function readSession(req) {
  const m = (req.headers.get("cookie") || "").match(/session=([^;]+)/);
  if (!m) return null;
  const [p, s] = m[1].split(".");
  if (!p || !s || !safeEq(s, sign(p))) return null;
  const d = JSON.parse(Buffer.from(p, "base64url").toString());
  return d.exp > Date.now() ? d : null;
}
function newCode() {
  const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  return "HAXX-" + Array.from(crypto.randomBytes(8), (b) => A[b % A.length]).join("");
}
const applyLevel = (u, level) => { u.level = level; u.paid = level === "paid"; return u; };
 
async function handle(req) {
  const url = new URL(req.url);
  const route = url.pathname.replace(/^\/api\//, "");
  const redirect = `${url.origin}/api/callback`;
 
  for (const v of ["SESSION_SECRET", "DISCORD_CLIENT_ID"])
    if (!process.env[v]) return new Response(`Variable ${v} manquante sur Netlify (Environment variables).`, { status: 500 });
  if (route === "login") {
    const state = crypto.randomBytes(16).toString("hex");
    const q = new URLSearchParams({ client_id: process.env.DISCORD_CLIENT_ID, response_type: "code",
      redirect_uri: redirect, scope: "identify", state });
    return new Response(null, { status: 302, headers: {
      location: `https://discord.com/oauth2/authorize?${q}`, "set-cookie": cookie("oauth_state", state, 600) } });
  }
  if (route === "callback") {
    const state = (req.headers.get("cookie") || "").match(/oauth_state=([^;]+)/)?.[1];
    if (!state || state !== url.searchParams.get("state") || !url.searchParams.get("code"))
      return new Response("Connexion invalide. Retourne à l'accueil et réessaie.", { status: 400 });
    const t = await fetch("https://discord.com/api/oauth2/token", { method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ client_id: process.env.DISCORD_CLIENT_ID, client_secret: process.env.DISCORD_CLIENT_SECRET,
        grant_type: "authorization_code", code: url.searchParams.get("code"), redirect_uri: redirect }) });
    if (!t.ok) return new Response("Discord a refusé la connexion.", { status: 400 });
    const { access_token } = await t.json();
    const u = await (await fetch("https://discord.com/api/users/@me", { headers: { authorization: `Bearer ${access_token}` } })).json();
    const name = u.global_name || u.username;
    const users = getStore("users");
    const rec = (await users.get(u.id, { type: "json" })) || fresh();
    rec.name = name; rec.lastSeen = Date.now(); await users.setJSON(u.id, rec);
    const p = Buffer.from(JSON.stringify({ id: u.id, name, exp: Date.now() + 30 * 864e5 })).toString("base64url");
    return new Response(null, { status: 302, headers: new Headers([["location", "/formation.html"],
      ["set-cookie", cookie("session", `${p}.${sign(p)}`, 30 * 86400)], ["set-cookie", cookie("oauth_state", "", 0)]]) });
  }
  if (route === "logout")
    return new Response(null, { status: 302, headers: { location: "/", "set-cookie": cookie("session", "", 0) } });
 
  const s = readSession(req);
  if (!s) return json({ error: "non connecté" }, 401);
  const users = getStore("users"), codes = getStore("codes");
  const user = (await users.get(s.id, { type: "json" })) || fresh();
  const level = user.paid ? "paid" : user.level || null;
  const isAdmin = list(process.env.ADMIN_IDS).includes(s.id);
  const canSee = (m) => level === "paid" || (level === "free" && !m.premium);
  const allowed = new Set(MODULES.filter(canSee).flatMap((m) => m.lessons.map((l) => l.id)));
  const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
  const save = () => users.setJSON(s.id, user);
 
  if (route === "me") return json({ id: s.id, name: s.name, level, isAdmin,
    done: user.done.filter((i) => allowed.has(i)), last: allowed.has(user.last) ? user.last : null });
 
  if (route === "lessons") return json(MODULES.map((m) => ({ id: m.id, title: m.title, premium: m.premium, goal: m.goal || "", locked: !canSee(m),
    lessons: m.lessons.map((l) => ({ id: l.id, title: l.title })) })));
 
  if (route === "lesson") {
    const id = url.searchParams.get("id");
    const l = MODULES.flatMap((m) => m.lessons).find((x) => x.id === id);
    if (!l) return json({ error: "introuvable" }, 404);
    if (!allowed.has(id)) return json({ error: "Licence complète requise." }, 403);
    return json(l);
  }
 
  if (route === "progress" && req.method === "POST") {
    if (Array.isArray(body.done)) user.done = [...new Set(body.done.map(String).filter((i) => allowed.has(i)))];
    if (allowed.has(body.last)) user.last = body.last;
    await save(); return json({ ok: true });
  }
 
  if (route === "redeem" && req.method === "POST") {
    if (user.tries >= 10) return json({ error: "Trop d'essais. Contacte HAXX sur Discord." }, 429);
    const c = String(body.code || "").trim().toUpperCase();
    const fail = async () => { user.tries += 1; await save(); return json({ error: "Code incorrect ou déjà utilisé." }, 403); };
    if (!c) return fail();
    if (list(process.env.FREE_CODES || "HAXX-FREE").map((x) => x.toUpperCase()).includes(c)) {
      if (!user.paid) applyLevel(user, "free");
      user.tries = 0; await save(); return json({ ok: true, level: user.paid ? "paid" : "free" });
    }
    const rec = await codes.get(c, { type: "json" });
    if (!rec || (rec.usedBy && rec.usedBy !== s.id)) return fail();
    if (!rec.usedBy) { rec.usedBy = s.id; rec.usedByName = s.name; rec.usedAt = Date.now(); await codes.setJSON(c, rec); }
    if (!(rec.level === "free" && user.paid)) applyLevel(user, rec.level);
    user.tries = 0; await save(); return json({ ok: true, level: user.paid ? "paid" : "free" });
  }
 
 
  // ---------- Ressources et support ----------
  const resMeta = getStore("resources"), resFiles = getStore("resourcefiles"), threads = getStore("threads");
  const mayLevel = (lv) => isAdmin || level === "paid" || (level === "free" && lv === "free");
  const okId = (v) => /^[a-z0-9]{6,24}$/.test(String(v || ""));
  const newId = () => Date.now().toString(36) + crypto.randomBytes(3).toString("hex");
  const mayUse = !!level || isAdmin;
  const visible = (t) => isAdmin || !t.private || t.authorId === s.id;
  const readAll = async (st) => (await Promise.all((await st.list()).blobs.map((b) => st.get(b.key, { type: "json" })))).filter(Boolean);
 
  if (route === "resources") {
    if (!mayUse) return json({ error: "Accès requis." }, 403);
    return json((await readAll(resMeta)).sort((a, b) => b.createdAt - a.createdAt).map((r) => ({
      id: r.id, title: r.title, level: r.level, type: r.type, filename: r.filename || null, locked: !mayLevel(r.level) })));
  }
  if (route === "resource") {
    const id = url.searchParams.get("id");
    const r = okId(id) && (await resMeta.get(id, { type: "json" }));
    if (!r) return json({ error: "introuvable" }, 404);
    if (!mayLevel(r.level)) return json({ error: "Licence complète requise." }, 403);
    if (r.type === "link") return new Response(null, { status: 302, headers: { location: r.url } });
    const buf = await resFiles.get(id, { type: "arrayBuffer" });
    if (!buf) return json({ error: "Fichier manquant." }, 404);
    return new Response(buf, { headers: { "content-type": r.mime || "application/octet-stream", "x-content-type-options": "nosniff",
      "content-disposition": `attachment; filename*=UTF-8''${encodeURIComponent(r.filename || "fichier")}` } });
  }
 
  if (route === "threads") {
    if (!mayUse) return json({ error: "Accès requis." }, 403);
    return json((await readAll(threads)).filter(visible).sort((a, b) => b.updatedAt - a.updatedAt).map((t) => ({
      id: t.id, title: t.title, authorName: t.authorName, status: t.status, private: t.private, replies: t.replies.length,
      updatedAt: t.updatedAt, mine: t.authorId === s.id, answered: t.replies.some((r) => r.isAdmin) })));
  }
  if (route === "thread") {
    const t = mayUse && okId(url.searchParams.get("id")) && (await threads.get(url.searchParams.get("id"), { type: "json" }));
    if (!t || !visible(t)) return json({ error: "introuvable" }, 404);
    return json({ ...t, authorId: undefined, mine: t.authorId === s.id, replies: t.replies.map((r) => ({ ...r, authorId: undefined })) });
  }
  if (route === "thread-new" && req.method === "POST") {
    if (!mayUse) return json({ error: "Accès requis." }, 403);
    if (Date.now() - (user.lastPost || 0) < 15000) return json({ error: "Attends quelques secondes avant de reposter." }, 429);
    const title = String(body.title || "").trim().slice(0, 120), text = String(body.body || "").trim().slice(0, 2000);
    if (!title || !text) return json({ error: "Le titre et le message sont obligatoires." }, 400);
    const t = { id: newId(), authorId: s.id, authorName: s.name, title, body: text, private: !!body.private,
      status: "open", createdAt: Date.now(), updatedAt: Date.now(), replies: [] };
    await threads.setJSON(t.id, t); user.lastPost = Date.now(); await save();
    if (process.env.DISCORD_WEBHOOK_URL) fetch(process.env.DISCORD_WEBHOOK_URL, { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ content: `Nouvelle question de ${s.name} : ${title.slice(0, 100)}\n${url.origin}/support.html`, allowed_mentions: { parse: [] } }) }).catch(() => {});
    return json({ id: t.id });
  }
  if (["thread-reply", "thread-status", "thread-delete"].includes(route) && req.method === "POST") {
    const t = mayUse && okId(body.id) && (await threads.get(body.id, { type: "json" }));
    if (!t || !visible(t)) return json({ error: "introuvable" }, 404);
    if (route === "thread-delete") {
      if (!isAdmin) return json({ error: "Accès refusé." }, 403);
      await threads.delete(t.id); return json({ ok: true });
    }
    if (route === "thread-status") {
      if (!isAdmin && t.authorId !== s.id) return json({ error: "Accès refusé." }, 403);
      t.status = body.status === "resolved" ? "resolved" : "open";
    } else {
      const text = String(body.body || "").trim().slice(0, 2000);
      if (!text || t.replies.length >= 200) return json({ error: "Message vide ou fil complet." }, 400);
      t.replies.push({ id: newId(), authorName: isAdmin ? "HAXX" : s.name, isAdmin, body: text, createdAt: Date.now() });
      if (!isAdmin) t.status = "open";
    }
    t.updatedAt = Date.now(); await threads.setJSON(t.id, t); return json({ ok: true });
  }
 
  if (route.startsWith("admin/")) {
    if (!isAdmin) return json({ error: "Accès refusé." }, 403);
    const all = async (store) => Promise.all((await store.list()).blobs.map(async (b) => ({ key: b.key, ...(await store.get(b.key, { type: "json" })) })));
    if (route === "admin/users") return json((await all(users)).map((u) => ({ id: u.key, name: u.name || "—",
      level: u.paid ? "paid" : u.level || null, done: (u.done || []).length, lastSeen: u.lastSeen || null })));
    if (route === "admin/codes" && req.method === "GET") return json((await all(codes)).sort((a, b) => b.createdAt - a.createdAt));
    if (route === "admin/codes") {
      const n = Math.min(Math.max(parseInt(body.count) || 1, 1), 50);
      const lvl = body.level === "free" ? "free" : "paid", made = [];
      for (let i = 0; i < n; i++) { const code = newCode(); await codes.setJSON(code, { level: lvl, createdAt: Date.now(), usedBy: null }); made.push(code); }
      return json({ codes: made });
    }
    if (route === "admin/resource-add") {
      const title = String(body.title || "").trim().slice(0, 100);
      if (!title) return json({ error: "Titre obligatoire." }, 400);
      const id = newId(), meta = { id, title, level: body.level === "free" ? "free" : "paid", createdAt: Date.now() };
      if (body.type === "link") {
        if (!/^https:\/\//.test(String(body.url || ""))) return json({ error: "Le lien doit commencer par https://" }, 400);
        Object.assign(meta, { type: "link", url: String(body.url) });
      } else {
        const buf = Buffer.from(String(body.data || ""), "base64");
        if (!buf.length || buf.length > 4 * 1024 * 1024) return json({ error: "Fichier vide ou trop lourd (4 Mo max)." }, 400);
        await resFiles.set(id, buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
        Object.assign(meta, { type: "file", filename: String(body.name || "fichier").replace(/[\r\n"]/g, "").slice(0, 150),
          mime: String(body.mime || "application/octet-stream").slice(0, 100) });
      }
      await resMeta.setJSON(id, meta); return json({ ok: true });
    }
    if (route === "admin/resource-delete") {
      if (!okId(body.id)) return json({ error: "introuvable" }, 404);
      await resMeta.delete(body.id); await resFiles.delete(body.id); return json({ ok: true });
    }
    if (route === "admin/code-delete") { await codes.delete(String(body.code || "").toUpperCase()); return json({ ok: true }); }
    if (route === "admin/set-level") {
      const id = String(body.id || "");
      if (!/^\d{5,25}$/.test(id)) return json({ error: "Identifiant Discord invalide." }, 400);
      const u = (await users.get(id, { type: "json" })) || fresh();
      applyLevel(u, ["free", "paid"].includes(body.level) ? body.level : null);
      await users.setJSON(id, u); return json({ ok: true });
    }
  }
  return json({ error: "introuvable" }, 404);
}
export default async (req) => {
  try { return await handle(req); }
  catch (e) { console.error(e); return new Response("Erreur serveur : " + e.message, { status: 500, headers: { "content-type": "text/plain; charset=utf-8" } }); }
};
export const config = { path: "/api/*" };
 
