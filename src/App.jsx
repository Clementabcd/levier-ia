import React, { useState, useEffect, useRef } from "react";

/* ================================================================== */
/* CONTENU PÉDAGOGIQUE                                                 */
/* ================================================================== */

const PARCOURS = [
  {
    id: "comprendre",
    numero: "01",
    titre: "Comprendre l'IA",
    description: "Ce qu'un modèle sait vraiment faire, et pourquoi.",
    modules: [
      {
        id: "m1",
        titre: "Ce qu'un LLM fait vraiment",
        lecon: {
          paragraphes: [
            "Un modèle de langage ne \u00abpense\u00bb pas et ne \u00absait\u00bb rien au sens humain. Il prédit, mot après mot, la suite la plus probable d'un texte, en s'appuyant sur des milliards d'exemples vus à l'entraînement.",
            "Cette prédiction statistique lui permet d'imiter le raisonnement, la synthèse, l'écriture ou le code, mais elle n'est pas une compréhension au sens où l'entend un humain. L'IA n'a pas d'expérience du monde, seulement des motifs de langage.",
            "Comprendre ce mécanisme change la façon de l'utiliser : on obtient de meilleurs résultats en donnant du contexte précis, plutôt qu'en espérant que le modèle devine une intention non formulée.",
            "Par exemple, demander «écris un e-mail» donne un résultat plat, alors que préciser le destinataire, l'objectif et le ton oriente immédiatement la prédiction vers un texte réellement utilisable.",
          ],
          points: [
            "Un LLM prédit du texte, il ne sait rien au sens humain",
            "Plus le contexte fourni est précis, meilleure est la prédiction",
            "Imiter le raisonnement n'est pas une garantie d'exactitude",
          ],
        },
        quiz: [
          { q: "Que fait fondamentalement un modèle de langage ?", options: ["Il consulte une base de données en temps réel", "Il prédit la suite la plus probable d'un texte", "Il raisonne comme un cerveau humain", "Il vérifie chaque fait avant de répondre"], bonne: 1, explication: "Un LLM génère du texte par prédiction statistique, pas par consultation ou raisonnement logique au sens humain." },
          { q: "Pourquoi donner du contexte précis améliore-t-il la réponse ?", options: ["Cela ralentit le modèle", "Cela réduit les prédictions hors sujet", "Cela n'a aucun effet", "Cela oblige le modèle à chercher sur internet"], bonne: 1, explication: "Un contexte précis guide la prédiction vers ce qui est réellement attendu." },
          { q: "Un LLM a-t-il une expérience du monde comme un humain ?", options: ["Oui, via ses capteurs", "Non, seulement des motifs de langage appris", "Oui, mais seulement pour les images", "Cela dépend uniquement du modèle"], bonne: 1, explication: "Un LLM n'a pas de perception directe du monde : il travaille uniquement sur du langage." },
        ],
        defi: {
          scenario: "Vous demandez à une IA \u00abCorrige ça\u00bb en collant un paragraphe, sans autre précision. La réponse est plate et générique. Que faites-vous ?",
          choix: [
            { texte: "Insister en répétant la même demande", correct: false },
            { texte: "Préciser le ton visé, le public, et ce qui doit changer précisément", correct: true },
            { texte: "Abandonner l'outil, il n'est pas fiable", correct: false },
            { texte: "Poser la question à un autre modèle en espérant un résultat différent", correct: false },
          ],
          feedback: "Le modèle prédit à partir de ce qu'on lui donne : plus la demande est précise, plus la prédiction sera pertinente.",
        },
      },
      {
        id: "m2",
        titre: "Pourquoi l'IA se trompe",
        lecon: {
          paragraphes: [
            "Une hallucination, c'est une information inventée mais formulée avec la même assurance qu'un fait vérifié. Ce n'est pas un bug rare : c'est une conséquence directe du mécanisme de prédiction.",
            "Les hallucinations sont plus fréquentes sur les faits précis (dates, chiffres, citations), les événements récents, et les questions pointues sur un sujet de niche.",
            "La parade n'est pas de se méfier de l'IA en permanence, mais de savoir où vérifier : citations, statistiques, noms propres, références légales ou médicales méritent toujours une double vérification.",
            "Un bon réflexe consiste à traiter toute IA comme un collègue brillant mais parfois trop sûr de lui : utile pour un premier jet, mais dont les affirmations précises méritent d'être confirmées avant d'être répétées ailleurs.",
          ],
          points: [
            "Une hallucination est énoncée avec la même assurance qu'un fait vrai",
            "Elle est plus fréquente sur dates, chiffres, citations, sujets de niche",
            "Vérifier systématiquement les faits précis évite le piège",
          ],
        },
        quiz: [
          { q: "Qu'est-ce qu'une hallucination IA ?", options: ["Un bug rare et aléatoire", "Une information inventée énoncée avec assurance", "Une réponse trop longue", "Un refus de répondre"], bonne: 1, explication: "C'est une invention formulée avec la même confiance qu'un fait exact." },
          { q: "Sur quel type de contenu le risque est-il le plus élevé ?", options: ["Les salutations", "Les citations exactes et statistiques précises", "Les résumés généraux", "Les traductions simples"], bonne: 1, explication: "Les éléments précis et vérifiables sont le terrain le plus propice aux hallucinations plausibles." },
          { q: "Quelle est la bonne posture face à ce risque ?", options: ["Ne plus jamais utiliser l'IA pour des faits", "Vérifier systématiquement les éléments précis", "Faire confiance si la réponse est détaillée", "Demander à l'IA si elle est sûre d'elle"], bonne: 1, explication: "Vérifier les éléments précis reste la seule parade fiable." },
        ],
        defi: {
          scenario: "L'IA vous cite une étude avec un nom d'auteur, une date et une revue précise, pour appuyer une affirmation surprenante. Que faites-vous ?",
          choix: [
            { texte: "Vous la citez telle quelle, l'IA a l'air sûre d'elle", correct: false },
            { texte: "Vous cherchez la source avant de vous en servir", correct: true },
            { texte: "Vous reformulez la citation sans vérifier", correct: false },
            { texte: "Vous ignorez l'information par principe", correct: false },
          ],
          feedback: "Les citations précises se vérifient, elles ne se supposent pas : c'est justement là que l'hallucination est la plus convaincante.",
        },
      },
      {
        id: "m3",
        titre: "Contexte et mémoire",
        lecon: {
          paragraphes: [
            "Une IA conversationnelle ne retient rien entre deux échanges, sauf si l'outil propose explicitement une mémoire persistante. Sans cela, chaque nouvelle conversation repart de zéro.",
            "La \u00abfenêtre de contexte\u00bb est la quantité de texte que le modèle peut prendre en compte à un instant donné. Au-delà de cette limite, les informations les plus anciennes peuvent être perdues.",
            "Savoir cela évite deux pièges : redemander des choses déjà dites en pensant que l'IA s'en souvient, ou ressaisir inutilement un contexte déjà présent dans la conversation.",
            "Dans les faits, mieux vaut pécher par excès de rappel que par excès de confiance : un bref résumé coûte quelques secondes, tandis qu'une contrainte oubliée peut invalider tout un travail déjà avancé.",
          ],
          points: [
            "Sans mémoire persistante, chaque conversation repart de zéro",
            "La fenêtre de contexte limite ce que le modèle peut réellement voir",
            "Rappeler les éléments clés en conversation longue évite les pertes",
          ],
        },
        quiz: [
          { q: "Que se passe-t-il par défaut entre deux conversations séparées ?", options: ["L'IA se souvient de tout", "L'IA ne conserve rien, sauf mémoire persistante activée", "L'IA retient seulement les noms propres", "Cela dépend de l'heure de la journée"], bonne: 1, explication: "Sans mémoire persistante activée, chaque session est indépendante." },
          { q: "Qu'est-ce que la fenêtre de contexte ?", options: ["Un réglage de sécurité", "La quantité de texte que le modèle peut prendre en compte", "Le nombre de messages autorisés par jour", "La taille de l'écran"], bonne: 1, explication: "C'est la limite de ce que le modèle peut effectivement considérer à un instant donné." },
          { q: "Dans une conversation très longue, que risque-t-il d'arriver ?", options: ["Rien, tout est retenu indéfiniment", "Les informations les plus anciennes peuvent être perdues", "Le modèle devient plus rapide", "La mémoire se sauvegarde automatiquement à vie"], bonne: 1, explication: "Passé la fenêtre de contexte, les éléments les plus anciens peuvent sortir du champ pris en compte." },
        ],
        defi: {
          scenario: "Après 40 messages dans la même conversation, l'IA semble oublier une contrainte donnée au tout début. Que faites-vous ?",
          choix: [
            { texte: "Vous partez du principe que l'IA vous ment", correct: false },
            { texte: "Vous rappelez brièvement la contrainte", correct: true },
            { texte: "Vous recommencez toute la conversation à chaque fois", correct: false },
            { texte: "Vous changez d'outil immédiatement", correct: false },
          ],
          feedback: "Rappeler une contrainte importante en cours de route est une pratique normale et efficace dans les échanges longs.",
        },
      },
      {
        id: "bonus",
        titre: "Jeu : chasse aux hallucinations",
        bonus: true,
        lecon: {
          paragraphes: [
            "Une hallucination se repère souvent à des détails : une précision chiffrée improbable, une citation trop parfaite, un nom propre qui sonne juste mais qui est invérifiable.",
            "Dans ce jeu, un court texte généré par IA contient plusieurs affirmations fabriquées, mélangées à des affirmations plausibles et générales. À vous de les repérer.",
            "Ce type d'exercice s'entraîne : plus vous repérez ces signaux dans des textes variés, plus le réflexe devient automatique face à n'importe quelle production IA, y compris dans votre travail quotidien.",
          ],
          points: [
            "Une précision chiffrée non sourcée est le premier signal à surveiller",
            "Une affirmation générale et prudente est rarement une hallucination",
            "Repérer, c'est déjà la moitié du travail de vérification",
          ],
        },
        jeu: {
          variante: "chasse",
          consigne: "Touchez les phrases qui vous semblent fabriquées, puis validez.",
          phrases: [
            { texte: "De plus en plus d'entreprises intègrent des outils d'IA dans leurs processus quotidiens.", fausse: false },
            { texte: "Selon une étude de l'Université de Stanford publiée en mars 2024, 92,7% des employés utilisent l'IA au moins trois fois par jour.", fausse: true, note: "Chiffre précis et citation d'étude non vérifiable telle quelle : signal classique d'hallucination." },
            { texte: "Ces outils sont principalement utilisés pour la rédaction, la synthèse et la recherche d'information.", fausse: false },
            { texte: "Le PDG de Microsoft, Jean Dupont, a déclaré que l'IA remplacerait 60% des postes administratifs d'ici 2026.", fausse: true, note: "Nom inventé associé à un vrai poste, avec une citation et un chiffre précis : à vérifier absolument." },
            { texte: "Cette adoption s'accompagne souvent d'une phase d'apprentissage et d'ajustement des pratiques.", fausse: false },
            { texte: "Un rapport interne non public de l'entreprise indique une productivité multipliée exactement par 4,3.", fausse: true, note: "Une source explicitement non vérifiable, assortie d'un chiffre trop précis : un piège fréquent." },
            { texte: "Les organisations qui réussissent le mieux sont celles qui forment leurs équipes à un usage critique de ces outils.", fausse: false },
          ],
        },
      },
    ],
  },
  {
    id: "outils",
    numero: "02",
    titre: "Choisir le bon outil",
    description: "La bonne machine pour la bonne tâche.",
    modules: [
      {
        id: "m1",
        titre: "Généraliste vs spécialisé",
        lecon: {
          paragraphes: [
            "Un assistant conversationnel généraliste excelle pour rédiger, résumer, expliquer, brainstormer ou coder ponctuellement. Il reste polyvalent, mais pas toujours le plus précis sur une tâche très spécifique.",
            "Un outil spécialisé (générateur d'image, outil de transcription, assistant tableur) est optimisé pour un seul type de tâche, avec souvent une meilleure qualité de résultat.",
            "Le réflexe à adopter : identifier d'abord la nature de la tâche, puis choisir l'outil pensé pour cette nature, plutôt que de forcer un seul outil à tout faire.",
            "Concrètement, un assistant généraliste suffit très bien pour explorer une idée ou rédiger un brouillon, mais dès qu'une tâche revient chaque semaine, il devient rentable d'investir dans l'outil spécialisé correspondant.",
          ],
          points: [
            "Le généraliste est polyvalent mais pas toujours optimal",
            "Le spécialisé est plus précis sur son domaine, mais borné à celui-ci",
            "Identifier la nature de la tâche avant de choisir l'outil",
          ],
        },
        quiz: [
          { q: "Quel est l'avantage principal d'un outil spécialisé ?", options: ["Il peut tout faire", "Il est optimisé et souvent plus précis sur sa tâche", "Il est toujours gratuit", "Il n'a pas besoin d'instructions"], bonne: 1, explication: "Un outil dédié est pensé pour un seul usage, avec une meilleure précision sur celui-ci." },
          { q: "Quel est le bon réflexe avant de choisir un outil ?", options: ["Utiliser toujours le même par habitude", "Identifier la nature de la tâche à accomplir", "Choisir l'outil le plus connu", "Demander à un ami"], bonne: 1, explication: "La nature de la tâche détermine la famille d'outil la plus adaptée." },
          { q: "Un assistant généraliste est-il toujours le meilleur choix pour une tâche très spécifique ?", options: ["Oui, toujours", "Pas nécessairement", "Non, jamais utilisable", "Cela dépend uniquement du prix"], bonne: 1, explication: "Sur une tâche pointue, un outil spécialisé peut donner un résultat nettement meilleur." },
        ],
        defi: {
          scenario: "Vous devez nettoyer et transcrire un enregistrement audio de deux heures. Quel outil privilégier ?",
          choix: [
            { texte: "Un assistant généraliste en collant l'audio en texte manuellement", correct: false },
            { texte: "Un outil de transcription spécialisé", correct: true },
            { texte: "Un générateur d'images", correct: false },
            { texte: "Aucun outil, tout faire à la main", correct: false },
          ],
          feedback: "Une tâche audio dédiée appelle un outil pensé pour l'audio : meilleure précision, gain de temps réel.",
        },
      },
      {
        id: "m2",
        titre: "Agents et automatisation",
        lecon: {
          paragraphes: [
            "Un agent IA ne se contente pas de répondre : il peut enchaîner plusieurs actions de façon autonome pour atteindre un objectif donné.",
            "Cette autonomie est puissante pour les tâches répétitives ou multi-étapes, mais elle demande un cadrage clair : objectif précis, limites explicites, et un point de contrôle humain avant toute action irréversible.",
            "Bon réflexe : réserver les agents aux tâches où l'erreur est facilement corrigible, et garder une supervision humaine sur les actions sensibles.",
            "Une bonne pratique consiste à commencer par observer l'agent sur des tâches à faible risque, avant de lui confier des actions qui touchent de l'argent, des données personnelles ou des engagements auprès de tiers.",
          ],
          points: [
            "Un agent enchaîne des actions de façon autonome vers un objectif",
            "Il demande un cadrage clair et des limites explicites",
            "La supervision humaine reste nécessaire sur les actions irréversibles",
          ],
        },
        quiz: [
          { q: "Qu'est-ce qui distingue un agent d'un simple chat ?", options: ["Rien, c'est la même chose", "Sa capacité à enchaîner plusieurs actions de façon autonome", "Il est toujours plus lent", "Il ne peut pas répondre en texte"], bonne: 1, explication: "L'autonomie multi-étapes est la caractéristique centrale d'un agent." },
          { q: "Quel type de tâche convient bien à un agent ?", options: ["Une tâche répétitive et bien cadrée", "Une décision médicale finale sans supervision", "Un paiement irréversible sans contrôle", "Aucune, les agents sont à éviter"], bonne: 0, explication: "Les tâches répétitives et cadrées sont le terrain idéal pour un agent." },
          { q: "Que faut-il garder sur les actions sensibles ou définitives ?", options: ["Rien de spécial", "Un point de contrôle humain avant l'action", "Une confirmation par SMS uniquement", "Une vérification par un autre agent uniquement"], bonne: 1, explication: "La supervision humaine reste indispensable avant toute action difficile à annuler." },
        ],
        defi: {
          scenario: "Vous configurez un agent pour trier vos e-mails et répondre automatiquement à certains d'entre eux. Quelle précaution prendre ?",
          choix: [
            { texte: "Aucune, l'agent gère tout seul", correct: false },
            { texte: "Définir des règles précises et garder une validation humaine pour les réponses sensibles", correct: true },
            { texte: "Laisser l'agent supprimer les messages qu'il juge inutiles", correct: false },
            { texte: "Désactiver toute limite pour aller plus vite", correct: false },
          ],
          feedback: "L'autonomie doit rester cadrée : règles claires, et supervision humaine sur ce qui est sensible.",
        },
      },
      {
        id: "m3",
        titre: "Panorama des familles d'outils",
        lecon: {
          paragraphes: [
            "On peut classer les outils IA par nature de production : texte, image, audio, code, et données.",
            "Chaque famille a ses propres forces : un outil image comprend la composition visuelle mais pas la nuance d'un texte juridique ; un outil de code comprend la syntaxe mais pas toujours l'intention métier complète.",
            "Construire son propre kit d'outils, adapté à ses tâches récurrentes, est plus efficace que d'essayer de tout faire avec un seul assistant généraliste.",
            "Ce kit n'a pas besoin d'être figé : il s'ajuste au fil du temps, à mesure que de nouvelles tâches récurrentes apparaissent et que de meilleurs outils spécialisés émergent dans chaque famille.",
          ],
          points: [
            "Les outils IA se répartissent par famille : texte, image, audio, code, données",
            "Chaque famille a ses forces et ses limites propres",
            "Un kit d'outils adapté bat un outil unique universel",
          ],
        },
        quiz: [
          { q: "Comment classer utilement les outils IA ?", options: ["Par prix uniquement", "Par nature de production", "Par nombre d'utilisateurs", "Par ordre alphabétique"], bonne: 1, explication: "La nature de production (texte, image, audio, code, données) est le critère le plus utile." },
          { q: "Un outil spécialisé en code comprend-il toujours l'intention métier complète ?", options: ["Oui, toujours parfaitement", "Pas toujours", "Non, jamais", "Cela dépend de la couleur de l'interface"], bonne: 1, explication: "Un outil de code excelle en syntaxe, mais l'intention métier reste à préciser par l'humain." },
          { q: "Quelle approche est la plus efficace au quotidien ?", options: ["Un seul outil universel pour tout", "Un kit d'outils adapté à ses tâches récurrentes", "Changer d'outil au hasard chaque semaine", "Éviter les outils spécialisés"], bonne: 1, explication: "Un kit personnalisé par type de tâche donne de meilleurs résultats qu'un outil unique." },
        ],
        defi: {
          scenario: "Vous devez rédiger un rapport, générer un visuel de couverture, et vérifier des chiffres dans un tableur. Quelle approche choisir ?",
          choix: [
            { texte: "Un seul assistant généraliste pour les trois tâches", correct: false },
            { texte: "Un outil texte, un outil image, un outil données, chacun pour sa tâche", correct: true },
            { texte: "Faire les trois tâches à la main", correct: false },
            { texte: "Un générateur d'images pour tout, y compris les chiffres", correct: false },
          ],
          feedback: "Chaque nature de tâche a sa famille d'outils la plus adaptée ; les combiner donne un meilleur résultat global.",
        },
      },
      {
        id: "bonus",
        titre: "Jeu : associez tâche et outil",
        bonus: true,
        lecon: {
          paragraphes: [
            "Ce jeu reprend l'essentiel du parcours : face à une tâche, identifier la famille d'outil la plus adaptée, sans hésiter.",
            "Chaque bonne association renforce le réflexe ; chaque erreur montre un piège fréquent de mauvais choix d'outil.",
            "Ce réflexe se muscle avec la pratique : plus vous vous entraînez à catégoriser rapidement une tâche, plus le choix du bon outil devient instinctif au quotidien, sans y réfléchir consciemment.",
          ],
          points: [
            "La nature de la tâche détermine la famille d'outil, pas l'inverse",
            "Un outil spécialisé bat presque toujours un généraliste sur son terrain",
            "S'entraîner à ce réflexe accélère toutes vos décisions d'outillage",
          ],
        },
        jeu: {
          variante: "association",
          consigne: "Touchez une tâche, puis l'outil qui lui correspond.",
          paires: [
            { tache: "Traduire un contrat de 10 pages", outil: "Traducteur spécialisé" },
            { tache: "Débugger une erreur dans une API", outil: "Agent de code" },
            { tache: "Créer une illustration pour un article", outil: "Générateur d'images" },
            { tache: "Planifier une série de rendez-vous", outil: "Agent autonome / assistant calendrier" },
            { tache: "Vérifier une information publiée cette semaine", outil: "Recherche IA en ligne" },
            { tache: "Nettoyer un tableau de données", outil: "Assistant tableur augmenté" },
          ],
        },
      },
    ],
  },
  {
    id: "workflow",
    numero: "03",
    titre: "Construire un workflow",
    description: "Enchaîner les étapes sans perdre le fil.",
    modules: [
      {
        id: "m1",
        titre: "Découper une tâche complexe",
        lecon: {
          paragraphes: [
            "Face à une tâche large et floue, l'IA produit souvent une réponse générique. Découper la tâche en sous-étapes précises donne des résultats bien plus exploitables à chaque étape.",
            "Ce découpage permet aussi de vérifier et corriger au fur et à mesure, plutôt que de découvrir un résultat final bancal après un seul gros prompt.",
            "Bonne pratique : traiter chaque sous-étape comme un mini-livrable validé avant de passer à la suivante.",
            "Ce découpage a un effet secondaire précieux : il rend visible, étape par étape, où l'IA excelle et où votre propre jugement doit reprendre la main, plutôt que de tout juger d'un bloc à la fin.",
          ],
          points: [
            "Une tâche large produit une réponse générique",
            "Découper en sous-étapes précises améliore nettement le résultat",
            "Valider chaque sous-étape avant de continuer",
          ],
        },
        quiz: [
          { q: "Que produit souvent une demande large et floue ?", options: ["Une réponse très précise", "Une réponse générique", "Une erreur systématique", "Un refus de répondre"], bonne: 1, explication: "Sans découpage, la réponse reste superficielle." },
          { q: "Quel est l'intérêt de découper une tâche complexe ?", options: ["Aucun", "Obtenir des résultats plus précis et vérifiables à chaque étape", "Ralentir le travail sans bénéfice", "Éviter d'utiliser l'IA"], bonne: 1, explication: "Chaque sous-étape devient un livrable vérifiable." },
          { q: "Quelle est une bonne pratique de découpage ?", options: ["Tout faire en un seul prompt géant", "Valider chaque sous-étape avant de continuer", "Ne jamais relire les étapes intermédiaires", "Changer de sujet à chaque étape"], bonne: 1, explication: "La validation progressive évite de découvrir les problèmes trop tard." },
        ],
        defi: {
          scenario: "Vous demandez en un seul message \u00abcrée-moi un plan marketing complet\u00bb. Le résultat est vague. Comment ajuster ?",
          choix: [
            { texte: "Répéter exactement la même demande", correct: false },
            { texte: "Découper en étapes : cible, positionnement, canaux, budget, calendrier", correct: true },
            { texte: "Abandonner et tout écrire sans IA", correct: false },
            { texte: "Demander un plan deux fois plus long", correct: false },
          ],
          feedback: "Le découpage en sous-étapes précises transforme une demande vague en un travail structuré et vérifiable.",
        },
      },
      {
        id: "m2",
        titre: "Garder le contexte sur la durée",
        lecon: {
          paragraphes: [
            "Sur un projet long, il est utile de maintenir un document de référence que l'on rappelle à l'IA au fil des sessions, plutôt que de tout reformuler de mémoire à chaque fois.",
            "Certains outils proposent des espaces de travail persistants ou une mémoire activable : les utiliser pour les projets récurrents évite de perdre du temps à recontextualiser.",
            "À défaut, un simple résumé structuré en début de conversation suffit souvent à retrouver la continuité.",
            "Un résumé efficace tient en quelques lignes : objectif du projet, décisions déjà prises, contraintes à respecter. Il évite autant de perdre du temps que de répéter une erreur déjà corrigée.",
          ],
          points: [
            "Un document de référence évite de tout reformuler à chaque session",
            "Les espaces de travail persistants sont utiles pour les projets récurrents",
            "Un résumé structuré en début d'échange rétablit la continuité",
          ],
        },
        quiz: [
          { q: "Que permet un document de référence sur un projet long ?", options: ["Rien de particulier", "Éviter de tout reformuler de mémoire à chaque session", "Remplacer complètement l'IA", "Accélérer la vitesse de frappe"], bonne: 1, explication: "Il centralise objectifs et contraintes, réutilisables d'une session à l'autre." },
          { q: "Quel est l'intérêt d'un espace de travail persistant ?", options: ["Aucun", "Conserver le contexte d'un projet récurrent entre les sessions", "Ralentir le travail", "Empêcher toute modification"], bonne: 1, explication: "Il évite de reperdre le fil à chaque nouvelle session." },
          { q: "Que faire à défaut de mémoire persistante ?", options: ["Abandonner le projet", "Donner un résumé structuré de l'avancement en début d'échange", "Recommencer le projet de zéro", "Changer d'outil systématiquement"], bonne: 1, explication: "Un résumé structuré rétablit rapidement la continuité." },
        ],
        defi: {
          scenario: "Vous reprenez un projet d'écriture après une semaine, dans une nouvelle conversation. Que faites-vous en premier ?",
          choix: [
            { texte: "Redémarrer sans aucun rappel de contexte", correct: false },
            { texte: "Donner un résumé structuré : objectif, avancement, contraintes", correct: true },
            { texte: "Recopier l'intégralité de l'ancienne conversation", correct: false },
            { texte: "Changer complètement d'outil", correct: false },
          ],
          feedback: "Un résumé structuré au démarrage rétablit la continuité sans perdre de temps.",
        },
      },
      {
        id: "m3",
        titre: "Itérer jusqu'au résultat final",
        lecon: {
          paragraphes: [
            "Le premier résultat d'une IA est rarement le résultat final : c'est un brouillon de travail. La qualité vient de l'itération.",
            "Un retour précis est bien plus efficace qu'un retour vague comme « améliore ça ».",
            "Garder les meilleures versions intermédiaires permet aussi de combiner les points forts de plusieurs itérations plutôt que de repartir de zéro à chaque fois.",
            "Il est utile de considérer chaque itération comme une expérience : ce qui n'a pas fonctionné donne autant d'information sur comment reformuler la demande que ce qui a fonctionné.",
          ],
          points: [
            "Le premier résultat est un brouillon, pas un livrable final",
            "Un retour précis vaut mieux qu'un retour vague",
            "Conserver les bonnes versions intermédiaires pour les combiner",
          ],
        },
        quiz: [
          { q: "Le premier résultat d'une IA est généralement :", options: ["Le résultat final parfait", "Un brouillon de travail à affiner", "Toujours inutilisable", "Impossible à modifier"], bonne: 1, explication: "C'est un point de départ, pas un livrable définitif." },
          { q: "Quel type de retour est le plus efficace ?", options: ["Un retour vague", "Un retour précis sur ce qui doit changer et pourquoi", "Aucun retour, juste régénérer", "Un retour uniquement sur la longueur"], bonne: 1, explication: "La précision du retour cible directement l'itération suivante." },
          { q: "Pourquoi garder les versions intermédiaires ?", options: ["Pour rien", "Pour combiner leurs points forts respectifs", "Parce que c'est obligatoire techniquement", "Pour ralentir le travail"], bonne: 1, explication: "Combiner les meilleurs éléments de chaque version donne souvent le meilleur résultat final." },
        ],
        defi: {
          scenario: "Le texte généré est correct mais trop scolaire pour votre public. Quel retour donner ?",
          choix: [
            { texte: "\u00abC'est nul, refais\u00bb", correct: false },
            { texte: "\u00abRends-le plus direct, pour un lecteur non-expert, en gardant les mêmes exemples\u00bb", correct: true },
            { texte: "Ne rien dire et régénérer au hasard", correct: false },
            { texte: "Changer complètement de sujet", correct: false },
          ],
          feedback: "Un retour précis sur le ton, le public et ce qui doit rester permet une itération ciblée et efficace.",
        },
      },
      {
        id: "bonus",
        titre: "Jeu : remettez les étapes dans l'ordre",
        bonus: true,
        lecon: {
          paragraphes: [
            "Un bon workflow suit un ordre logique : clarifier, découper, traiter, vérifier, assembler. Inverser cet ordre coûte du temps et de la qualité.",
            "Ce jeu vous demande de reconstruire cet ordre pour un dossier complexe traité avec l'IA.",
            "Cet ordre n'est pas rigide au sens strict : certaines étapes peuvent se répéter en boucle, mais l'enchaînement global — clarifier avant de découper, vérifier avant d'assembler — reste, lui, une base fiable.",
          ],
          points: [
            "Clarifier l'objectif avant tout évite les allers-retours inutiles",
            "Vérifier vient après le traitement, jamais après la diffusion",
            "L'assemblage final est toujours la dernière étape",
          ],
        },
        jeu: {
          variante: "sequence",
          consigne: "Touchez les étapes dans le bon ordre, de la première à la dernière.",
          etapesMelangees: [
            "Vérifier et croiser les éléments factuels obtenus",
            "Clarifier l'objectif final et le format attendu",
            "Assembler et relire l'ensemble avant diffusion",
            "Traiter chaque sous-étape avec l'outil le plus adapté",
            "Découper la tâche en sous-étapes précises",
          ],
          ordreCorrect: [
            "Clarifier l'objectif final et le format attendu",
            "Découper la tâche en sous-étapes précises",
            "Traiter chaque sous-étape avec l'outil le plus adapté",
            "Vérifier et croiser les éléments factuels obtenus",
            "Assembler et relire l'ensemble avant diffusion",
          ],
        },
      },
    ],
  },
  {
    id: "verifier",
    numero: "04",
    titre: "Vérifier & garder l'esprit critique",
    description: "Garder le jugement dans la boucle.",
    modules: [
      {
        id: "m1",
        titre: "Repérer une hallucination",
        lecon: {
          paragraphes: [
            "Les signaux d'alerte incluent une précision inhabituelle sans source citée, des chiffres suspects, et une assurance uniforme même sur des points contestés.",
            "Bon réflexe : demander la source explicitement, puis la vérifier soi-même, une IA peut inventer une source aussi facilement qu'un fait.",
            "Sur les sujets à fort enjeu, la vérification indépendante n'est pas optionnelle, quelle que soit la qualité apparente de la réponse.",
            "Un exercice utile consiste à se demander, face à toute affirmation précise : «pourrais-je retrouver cette information ailleurs en deux minutes ?» Si la réponse est non, elle mérite d'être traitée avec prudence.",
          ],
          points: [
            "Précision non sourcée et assurance uniforme sont des signaux d'alerte",
            "Demander une source ne suffit pas : il faut la vérifier soi-même",
            "Sur les sujets à fort enjeu, la vérification indépendante est indispensable",
          ],
        },
        quiz: [
          { q: "Quel est un signal d'alerte d'hallucination possible ?", options: ["Une réponse courte", "Une précision inhabituelle sans source citée", "Une réponse en plusieurs langues", "Un ton poli"], bonne: 1, explication: "Une précision surprenante et non sourcée mérite une vérification." },
          { q: "Une IA peut-elle inventer une source qui semble crédible ?", options: ["Non, jamais", "Oui, aussi facilement qu'un fait", "Seulement pour les images", "Uniquement si on le lui demande"], bonne: 1, explication: "Les sources citées peuvent elles-mêmes être inventées." },
          { q: "Sur les sujets à fort enjeu, que faut-il faire ?", options: ["Faire confiance si détaillé", "Vérifier de façon indépendante systématiquement", "Ne jamais utiliser l'IA", "Demander à l'IA si elle est sûre"], bonne: 1, explication: "Seule une vérification indépendante garantit la fiabilité sur ces sujets." },
        ],
        defi: {
          scenario: "L'IA affirme qu'un article de loi précis autorise une pratique, sans que vous puissiez le confirmer. Que faites-vous ?",
          choix: [
            { texte: "Vous vous en servez tel quel", correct: false },
            { texte: "Vous vérifiez le texte de loi auprès d'une source officielle", correct: true },
            { texte: "Vous demandez à l'IA de jurer que c'est vrai", correct: false },
            { texte: "Vous ignorez l'information sans chercher plus loin", correct: false },
          ],
          feedback: "Sur un sujet juridique, seule une vérification officielle permet de trancher.",
        },
      },
      {
        id: "m2",
        titre: "Croiser les sources",
        lecon: {
          paragraphes: [
            "Une seule réponse IA, même détaillée, reste une seule source. Croiser avec une recherche indépendante ou un second avis réduit fortement le risque d'erreur non détectée.",
            "Le croisement est particulièrement utile quand les enjeux sont élevés, ou quand la réponse contredit ce que vous saviez déjà.",
            "Pour des tâches à faible enjeu, ce niveau de vérification n'est pas nécessaire : adapter l'effort de vérification à l'enjeu réel.",
            "En pratique, deux minutes de recherche complémentaire suffisent souvent à confirmer ou infirmer un point clé, un investissement minime comparé au coût d'une erreur propagée dans un document final.",
          ],
          points: [
            "Une réponse IA reste une seule source, même si elle est détaillée",
            "Croiser les sources réduit le risque d'erreur non détectée",
            "Adapter l'effort de vérification à l'enjeu réel de la tâche",
          ],
        },
        quiz: [
          { q: "Pourquoi croiser les sources même avec une réponse IA détaillée ?", options: ["Ce n'est jamais utile", "Une réponse détaillée reste une seule source", "Pour ralentir le travail", "Parce que l'IA le demande"], bonne: 1, explication: "Le détail n'élimine pas le risque d'erreur d'une source unique." },
          { q: "Que faire quand une réponse IA contredit ce que vous saviez déjà ?", options: ["L'ignorer systématiquement", "Creuser le désaccord", "Accepter l'IA sans réfléchir", "Changer immédiatement de sujet"], bonne: 1, explication: "Un désaccord mérite d'être vérifié, pas ignoré." },
          { q: "Faut-il vérifier avec le même niveau d'exigence une tâche à faible enjeu ?", options: ["Oui, toujours au maximum", "Non, l'effort doit s'adapter à l'enjeu réel", "Cela n'a pas d'importance", "Il ne faut jamais vérifier"], bonne: 1, explication: "L'effort de vérification doit être proportionné à l'enjeu." },
        ],
        defi: {
          scenario: "L'IA vous donne un chiffre de marché qui contredit une statistique que vous connaissiez. Que faites-vous ?",
          choix: [
            { texte: "Vous gardez le chiffre de l'IA car il semble récent", correct: false },
            { texte: "Vous cherchez une source indépendante pour trancher", correct: true },
            { texte: "Vous ignorez les deux chiffres", correct: false },
            { texte: "Vous mélangez les deux chiffres arbitrairement", correct: false },
          ],
          feedback: "Un désaccord entre deux sources se tranche par une vérification indépendante, jamais par préférence arbitraire.",
        },
      },
      {
        id: "m3",
        titre: "Ne pas sur-déléguer son jugement",
        lecon: {
          paragraphes: [
            "L'IA est un excellent accélérateur, mais la décision finale doit rester la vôtre, surtout sur des choix personnels, professionnels ou éthiques.",
            "Un texte fluide et confiant n'est pas un gage de justesse : la forme et le fond sont deux choses différentes, et l'IA excelle particulièrement dans la forme.",
            "Bon réflexe : utiliser l'IA pour explorer des options et accélérer le travail, mais garder l'évaluation finale de votre côté.",
            "Une question simple aide à garder ce réflexe : «si cette décision se révèle mauvaise, pourrai-je dire pourquoi je l'ai prise ?» Si la seule réponse est «l'IA l'a suggéré», le jugement a été trop délégué.",
          ],
          points: [
            "La décision finale doit rester humaine, surtout sur les choix importants",
            "Une forme fluide n'est pas un gage de justesse du fond",
            "Utiliser l'IA pour explorer, garder l'évaluation finale pour soi",
          ],
        },
        quiz: [
          { q: "Un texte fluide et bien formulé est-il un gage de justesse ?", options: ["Oui, toujours", "Non, la forme et le fond sont différents", "Oui, si le texte est long", "Cela dépend de la police d'écriture"], bonne: 1, explication: "La qualité de forme n'atteste pas de la justesse du fond." },
          { q: "Où doit rester la décision finale sur un choix important ?", options: ["Entièrement du côté de l'IA", "Du côté humain", "Partagée à 50/50 automatiquement", "Cela n'a pas d'importance"], bonne: 1, explication: "La responsabilité de la décision reste humaine." },
          { q: "Quel est le bon usage de l'IA dans une prise de décision ?", options: ["Remplacer la réflexion personnelle", "Explorer des options, garder l'évaluation pour soi", "Ne jamais l'utiliser pour des décisions", "Toujours suivre sa première suggestion"], bonne: 1, explication: "L'IA explore, l'humain tranche." },
        ],
        defi: {
          scenario: "L'IA vous recommande une option pour une décision professionnelle importante, avec un argumentaire très convaincant. Que faites-vous ?",
          choix: [
            { texte: "Vous suivez la recommandation telle quelle", correct: false },
            { texte: "Vous examinez l'argumentaire de façon critique et décidez vous-même", correct: true },
            { texte: "Vous demandez à l'IA de décider définitivement", correct: false },
            { texte: "Vous ignorez la recommandation sans la lire", correct: false },
          ],
          feedback: "Un argumentaire convaincant ne garantit pas que le fond soit le meilleur choix pour vous.",
        },
      },
      {
        id: "bonus",
        titre: "Jeu : réflexe vérité",
        bonus: true,
        lecon: {
          paragraphes: [
            "Certaines affirmations méritent une vérification immédiate ; d'autres sont assez générales pour être acceptées telles quelles. Développer ce réflexe rapide évite de perdre du temps sur tout, ou de faire confiance à tort.",
            "Dans ce jeu, chaque affirmation défile avec un temps limité : décidez vite si elle est à vérifier, ou acceptable telle quelle.",
            "Ce jeu recrée volontairement une pression de temps : dans la vraie vie, ce réflexe doit rester rapide, sans quoi vérifier systématiquement tout ralentirait le travail au point de perdre l'intérêt de l'IA elle-même.",
          ],
          points: [
            "Un chiffre précis et une source non citée appellent une vérification",
            "Un conseil général et prudent est acceptable tel quel",
            "Ce réflexe s'entraîne, il devient plus rapide avec la pratique",
          ],
        },
        jeu: {
          variante: "reflexe",
          consigne: "Pour chaque affirmation, décidez vite : à vérifier, ou acceptable telle quelle ?",
          dureeParItem: 5,
          items: [
            { texte: "Cet article de loi de 2019 autorise explicitement cette pratique.", aVerifier: true },
            { texte: "En général, il vaut mieux relire un texte avant de l'envoyer.", aVerifier: false },
            { texte: "Selon une source non citée, 87% des utilisateurs préfèrent ce produit.", aVerifier: true },
            { texte: "Il est recommandé de sauvegarder son travail régulièrement.", aVerifier: false },
            { texte: "Cette molécule a un taux de succès de 99,4% dans une étude que je ne peux pas nommer.", aVerifier: true },
            { texte: "Les résumés aident à synthétiser un long document.", aVerifier: false },
            { texte: "Le juge Xavier Morel a rendu cette décision précise le 14 mars dernier.", aVerifier: true },
            { texte: "Prendre des notes structurées facilite la relecture.", aVerifier: false },
          ],
        },
      },
    ],
  },
  {
    id: "productivite",
    numero: "05",
    titre: "Productivité concrète",
    description: "Transformer l'IA en vrai gain de temps.",
    modules: [
      {
        id: "m1",
        titre: "Automatiser les tâches répétitives",
        lecon: {
          paragraphes: [
            "Les tâches répétitives et bien définies sont les meilleures candidates à l'automatisation par l'IA : le gain de temps est immédiat et l'erreur facilement détectable.",
            "Repérer ces tâches demande un petit audit : lister ce que vous faites chaque semaine de façon quasi identique, puis évaluer si une automatisation est possible.",
            "Commencer petit, une seule tâche bien précise, puis étendre progressivement, plutôt que de vouloir tout automatiser d'un coup.",
            "Un signe fiable qu'une tâche est prête à être automatisée : vous pourriez l'expliquer à quelqu'un d'autre en quelques phrases claires, sans exception ni cas particulier à gérer au cas par cas.",
          ],
          points: [
            "Les tâches répétitives et bien définies sont les meilleures candidates",
            "Un audit régulier permet de les repérer",
            "Commencer petit puis étendre progressivement",
          ],
        },
        quiz: [
          { q: "Quel type de tâche se prête le mieux à l'automatisation IA ?", options: ["Une tâche créative unique et complexe", "Une tâche répétitive et bien définie", "Une décision éthique sensible", "Une tâche jamais réalisée avant"], bonne: 1, explication: "La répétitivité et la clarté du cadre facilitent l'automatisation fiable." },
          { q: "Comment repérer les tâches à automatiser ?", options: ["Au hasard", "En listant ce qui est fait chaque semaine de façon quasi identique", "En demandant à l'IA de deviner", "En automatisant tout sans réfléchir"], bonne: 1, explication: "Un audit régulier révèle les tâches candidates." },
          { q: "Quelle approche est recommandée au démarrage ?", options: ["Tout automatiser d'un coup", "Commencer petit sur une tâche précise", "Ne jamais automatiser", "Automatiser en premier les tâches complexes"], bonne: 1, explication: "Commencer petit limite le risque et permet d'apprendre." },
        ],
        defi: {
          scenario: "Chaque semaine, vous reformatez manuellement le même type de rapport reçu de plusieurs collègues. Que faire ?",
          choix: [
            { texte: "Continuer à le faire manuellement", correct: false },
            { texte: "Créer une automatisation dédiée à ce reformatage précis", correct: true },
            { texte: "Automatiser tout votre travail d'un coup", correct: false },
            { texte: "Ignorer le problème", correct: false },
          ],
          feedback: "C'est exactement le type de tâche répétitive et bien définie qui se prête à une automatisation ciblée.",
        },
      },
      {
        id: "m2",
        titre: "Créer des modèles réutilisables",
        lecon: {
          paragraphes: [
            "Plutôt que de réécrire une instruction à chaque fois, un modèle réutilisable avec des cases à remplir (contexte, objectif, contraintes, format) fait gagner un temps considérable.",
            "Un bon modèle précise le format de sortie attendu, c'est souvent ce qui manque le plus dans les demandes ponctuelles.",
            "Conserver une petite bibliothèque personnelle de modèles transforme des demandes ad hoc en un vrai système de travail répétable.",
            "Un modèle gagne à être révisé de temps en temps : les meilleures formulations se découvrent souvent par l'usage, en observant ce qui produit régulièrement un bon résultat du premier coup.",
          ],
          points: [
            "Un modèle réutilisable structure contexte, objectif, contraintes, format",
            "Préciser le format de sortie attendu est souvent l'élément manquant",
            "Une bibliothèque personnelle de modèles rend le travail répétable",
          ],
        },
        quiz: [
          { q: "Que contient généralement un bon modèle réutilisable ?", options: ["Rien de précis", "Contexte, objectif, contraintes, format attendu", "Uniquement le sujet en un mot", "Une simple salutation"], bonne: 1, explication: "Ces quatre éléments cadrent efficacement une demande récurrente." },
          { q: "Quel élément manque le plus souvent dans les demandes ponctuelles ?", options: ["Le nom de l'utilisateur", "Le format de sortie attendu", "La date du jour", "Le nom du modèle d'IA utilisé"], bonne: 1, explication: "Préciser longueur, ton et structure change beaucoup le résultat." },
          { q: "Quel est l'intérêt d'une bibliothèque personnelle de modèles ?", options: ["Aucun", "Transformer des demandes ad hoc en système répétable", "Ralentir chaque nouvelle tâche", "Remplacer la réflexion"], bonne: 1, explication: "Elle capitalise sur ce qui fonctionne déjà." },
        ],
        defi: {
          scenario: "Vous rédigez chaque semaine un compte-rendu de réunion avec la même structure. Quelle est la meilleure approche ?",
          choix: [
            { texte: "Réécrire l'instruction en entier à chaque fois", correct: false },
            { texte: "Créer un modèle réutilisable précisant structure, ton et format", correct: true },
            { texte: "Ne jamais utiliser l'IA pour cette tâche", correct: false },
            { texte: "Changer de structure à chaque compte-rendu", correct: false },
          ],
          feedback: "Un modèle réutilisable avec un format clair évite de tout reformuler et garantit une cohérence.",
        },
      },
      {
        id: "m3",
        titre: "Connecter l'IA à vos outils",
        lecon: {
          paragraphes: [
            "Au-delà du simple chat, une IA connectée à vos outils peut agir directement sur vos données réelles : lire un e-mail, proposer un créneau, résumer un document.",
            "Ces connexions augmentent la puissance mais aussi la sensibilité : il faut comprendre quelles données sont accessibles, et limiter les accès à ce qui est nécessaire.",
            "Bonne pratique : commencer par des connexions en lecture seule, puis n'ouvrir les actions modificatrices qu'une fois la confiance établie.",
            "Cette progressivité n'est pas une perte de temps : elle permet de repérer rapidement un comportement inattendu, avant qu'il n'ait le pouvoir d'agir concrètement sur vos données ou vos communications.",
          ],
          points: [
            "Une IA connectée peut agir directement sur des données réelles",
            "Comprendre les accès et les limiter à ce qui est nécessaire",
            "Commencer par la lecture seule avant les actions modificatrices",
          ],
        },
        quiz: [
          { q: "Quel avantage apporte une IA connectée à vos outils ?", options: ["Aucun avantage réel", "Elle peut agir directement sur vos données réelles", "Elle devient automatiquement plus intelligente", "Elle remplace la vérification"], bonne: 1, explication: "L'accès direct aux outils permet des actions concrètes, pas seulement des réponses." },
          { q: "Quelle est une bonne pratique de sécurité à l'ouverture d'une connexion ?", options: ["Ouvrir tous les accès dès le départ", "Limiter les accès à ce qui est nécessaire", "Ne jamais connecter d'outil", "Partager ses mots de passe"], bonne: 1, explication: "Le principe du moindre accès limite les risques." },
          { q: "Que privilégier au démarrage d'une nouvelle connexion ?", options: ["Les actions modificatrices immédiatement", "La lecture seule d'abord", "Aucune limite dès le premier jour", "Un accès administrateur complet"], bonne: 1, explication: "La lecture seule permet d'observer le comportement avant d'ouvrir plus d'actions." },
        ],
        defi: {
          scenario: "Vous connectez pour la première fois votre messagerie à un assistant IA. Quelle configuration choisir au départ ?",
          choix: [
            { texte: "Autoriser l'envoi automatique dès le premier jour", correct: false },
            { texte: "Autoriser uniquement la lecture, pour observer son comportement", correct: true },
            { texte: "Donner un accès complet sans restriction", correct: false },
            { texte: "Refuser toute connexion par principe", correct: false },
          ],
          feedback: "Commencer en lecture seule permet d'évaluer la fiabilité avant de confier des actions modificatrices.",
        },
      },
      {
        id: "bonus",
        titre: "Jeu : automatiser ou garder humain ?",
        bonus: true,
        lecon: {
          paragraphes: [
            "Toutes les tâches ne se valent pas face à l'automatisation. Les tâches répétitives et sans enjeu se prêtent bien à l'IA ; les décisions sensibles ou engageantes doivent rester humaines.",
            "Ce jeu vous entraîne à trier rapidement une liste de tâches selon ce critère.",
            "Ce tri s'applique aussi à vos propres tâches réelles : dresser une liste similaire de votre semaine type est souvent le point de départ le plus concret pour identifier une première automatisation utile.",
          ],
          points: [
            "Répétitif, réversible, sans enjeu fort : bon candidat à l'automatisation",
            "Sensible, engageant, difficile à annuler : garder la décision humaine",
            "Ce tri rapide évite d'automatiser à l'aveugle ou de tout garder manuel par excès de prudence",
          ],
        },
        jeu: {
          variante: "tri",
          consigne: "Touchez une tâche, puis la catégorie qui lui correspond.",
          bacs: ["Automatiser", "Garder humain"],
          taches: [
            { texte: "Renommer 200 fichiers selon une convention", categorie: 0 },
            { texte: "Envoyer un rappel hebdomadaire type", categorie: 0 },
            { texte: "Extraire les montants d'une facture standard", categorie: 0 },
            { texte: "Trier des e-mails par catégorie connue", categorie: 0 },
            { texte: "Décider d'une orientation stratégique majeure", categorie: 1 },
            { texte: "Gérer un conflit sensible avec un client", categorie: 1 },
            { texte: "Valider un contrat juridique engageant", categorie: 1 },
            { texte: "Choisir la personne à embaucher", categorie: 1 },
          ],
        },
      },
    ],
  },
  {
    id: "qualite",
    numero: "06",
    titre: "Qualité de production",
    description: "Un résultat vraiment bon, pas \u00abmoyen IA\u00bb.",
    modules: [
      {
        id: "m1",
        titre: "Écrire sans perdre sa voix",
        lecon: {
          paragraphes: [
            "Un texte généré sans direction précise tend vers un style neutre et reconnaissable, le fameux \u00abton IA\u00bb. Donner des exemples de votre propre style aide le modèle à s'en approcher.",
            "Traiter la sortie IA comme un brouillon à retravailler, plutôt qu'un texte final à publier tel quel, préserve la qualité et l'authenticité de la voix.",
            "Relire à voix haute reste un excellent test : si le texte ne sonne pas comme vous le diriez, il mérite d'être retouché.",
            "Un test rapide et fiable : lire le texte à voix haute. Un passage qu'on ne prononcerait jamais ainsi dans une conversation réelle est souvent le signe d'une formulation trop générique à retravailler.",
          ],
          points: [
            "Sans direction, un texte IA tend vers un style neutre reconnaissable",
            "Donner des exemples de son propre style améliore le résultat",
            "Traiter la sortie comme un brouillon à retravailler, pas un final",
          ],
        },
        quiz: [
          { q: "Que produit souvent un texte IA sans direction stylistique ?", options: ["Un style toujours unique", "Un style neutre et reconnaissable", "Un texte toujours trop court", "Un texte impossible à lire"], bonne: 1, explication: "Sans guidage, le style tend vers une moyenne neutre et reconnaissable." },
          { q: "Comment aider le modèle à se rapprocher de votre propre style ?", options: ["Ne rien préciser", "Donner des exemples de votre style", "Écrire en majuscules", "Changer de langue"], bonne: 1, explication: "Un exemple concret guide directement le style produit." },
          { q: "Comment traiter idéalement la sortie IA ?", options: ["Comme un texte final à publier tel quel", "Comme un brouillon à retravailler", "Comme une source à ignorer", "Comme un texte à ne jamais modifier"], bonne: 1, explication: "Considérer la sortie comme un brouillon préserve la qualité finale." },
        ],
        defi: {
          scenario: "Le texte généré est correct mais ne sonne pas comme vous. Quelle action est la plus efficace ?",
          choix: [
            { texte: "Le publier tel quel", correct: false },
            { texte: "Fournir un exemple de votre style et demander de s'en rapprocher", correct: true },
            { texte: "Abandonner l'écriture assistée", correct: false },
            { texte: "Le raccourcir sans changer le style", correct: false },
          ],
          feedback: "Donner un exemple concret de votre style est le moyen le plus direct de rapprocher le résultat de votre voix propre.",
        },
      },
      {
        id: "m2",
        titre: "Coder avec rigueur",
        lecon: {
          paragraphes: [
            "Le code généré par une IA peut sembler fonctionnel tout en cachant des failles de sécurité ou des cas limites non gérés. La revue humaine reste indispensable.",
            "Demander explicitement des tests, des cas limites, et une explication du raisonnement aide à repérer les zones fragiles avant la production.",
            "L'IA accélère l'écriture et l'exploration, mais la responsabilité de ce qui est déployé reste celle du développeur qui valide le code.",
            "Sur des projets sensibles, demander systématiquement «quels cas limites n'ai-je pas gérés ?» avant de valider un code généré permet souvent de découvrir un bug évitable avant qu'il n'atteigne la production.",
          ],
          points: [
            "Un code fonctionnel en apparence peut cacher des failles",
            "Demander tests et explications aide à repérer les fragilités",
            "La responsabilité du code déployé reste celle du développeur",
          ],
        },
        quiz: [
          { q: "Un code généré qui semble fonctionner est-il forcément sûr ?", options: ["Oui, toujours", "Non, il peut cacher des failles ou cas limites", "Oui, si le code est court", "Cela dépend uniquement du langage"], bonne: 1, explication: "L'apparence de fonctionnement ne garantit pas l'absence de failles." },
          { q: "Que demander à l'IA pour repérer les zones fragiles ?", options: ["Rien", "Des tests, des cas limites, une explication du raisonnement", "Un code plus long", "Un code sans commentaires"], bonne: 1, explication: "Ces demandes explicites révèlent les angles morts potentiels." },
          { q: "Qui reste responsable du code finalement déployé ?", options: ["L'IA seule", "Le développeur qui valide le code", "Personne", "L'éditeur de l'outil IA"], bonne: 1, explication: "La validation finale, et donc la responsabilité, reste humaine." },
        ],
        defi: {
          scenario: "L'IA génère une fonction qui traite des paiements, sans gestion d'erreur visible. Que faites-vous ?",
          choix: [
            { texte: "Vous la déployez telle quelle", correct: false },
            { texte: "Vous demandez la gestion des cas limites et des tests avant de valider", correct: true },
            { texte: "Vous supprimez toute vérification pour aller plus vite", correct: false },
            { texte: "Vous faites confiance car l'IA est réputée fiable", correct: false },
          ],
          feedback: "Sur du code sensible, exiger tests et gestion des cas limites avant validation est indispensable.",
        },
      },
      {
        id: "m3",
        titre: "Visuel et audio : direction",
        lecon: {
          paragraphes: [
            "Pour l'image ou l'audio généré, une direction précise (style, ambiance, références) évite le résultat générique immédiatement reconnaissable comme fait par IA.",
            "Comme pour le texte, la première génération est un point de départ : ajuster progressivement donne un résultat bien plus abouti.",
            "Combiner plusieurs générations, garder un élément d'une version et un autre d'une seconde, permet souvent d'obtenir un résultat supérieur à chaque génération isolée.",
            "Garder une trace des consignes qui ont bien fonctionné, comme un petit glossaire personnel de styles et de réglages efficaces, accélère nettement les générations suivantes sur des projets similaires.",
          ],
          points: [
            "Une direction précise évite le rendu générique reconnaissable",
            "La première génération est un point de départ à affiner",
            "Combiner plusieurs générations donne souvent un meilleur résultat final",
          ],
        },
        quiz: [
          { q: "Que provoque une direction vague pour une génération visuelle ou audio ?", options: ["Un résultat toujours surprenant", "Un rendu générique reconnaissable comme fait par IA", "Un résultat plus rapide uniquement", "Un résultat toujours meilleur"], bonne: 1, explication: "Sans direction, le rendu tend vers un style générique." },
          { q: "Comment considérer la première génération d'image ou d'audio ?", options: ["Comme un résultat final", "Comme un point de départ à affiner", "Comme un échec à ignorer", "Comme une preuve que l'outil ne fonctionne pas"], bonne: 1, explication: "C'est un brouillon à itérer, comme pour le texte." },
          { q: "Quel est l'intérêt de combiner plusieurs générations ?", options: ["Aucun", "Obtenir un résultat final souvent supérieur", "Ralentir le travail", "Ce n'est techniquement jamais possible"], bonne: 1, explication: "Combiner les meilleurs éléments de chaque version améliore le résultat global." },
        ],
        defi: {
          scenario: "La première image générée pour votre logo est trop générique. Que faites-vous ?",
          choix: [
            { texte: "Vous l'acceptez telle quelle", correct: false },
            { texte: "Vous précisez style, références et contraintes, puis itérez", correct: true },
            { texte: "Vous abandonnez l'idée d'un logo généré", correct: false },
            { texte: "Vous changez complètement de projet", correct: false },
          ],
          feedback: "Préciser la direction et itérer sur plusieurs versions est le chemin le plus fiable vers un résultat abouti.",
        },
      },
      {
        id: "bonus",
        titre: "Jeu : le duel de la qualité",
        bonus: true,
        lecon: {
          paragraphes: [
            "Face à deux productions, repérer laquelle est réellement meilleure affine votre œil critique, que ce soit pour du texte, du code ou une consigne de génération visuelle.",
            "Dans ce jeu, comparez deux versions selon un critère donné et choisissez la meilleure.",
            "Ce même réflexe de comparaison, appliqué à vos propres productions assistées par IA, est l'un des moyens les plus rapides de progresser : générer deux variantes, puis choisir consciemment plutôt que garder la première venue.",
          ],
          points: [
            "Un critère clair rend la comparaison plus rapide et plus juste",
            "La forme la plus \u00ab pro \u00bb n'est pas toujours la plus efficace",
            "La précision d'une consigne se voit dans le résultat qu'elle produit",
          ],
        },
        jeu: {
          variante: "duel",
          consigne: "Choisissez la meilleure version selon le critère indiqué.",
          duels: [
            {
              critere: "Laquelle garde le mieux une voix directe et personnelle ?",
              a: "Il convient de souligner que la mise en œuvre de cette stratégie nécessite une allocation optimale des ressources disponibles.",
              b: "Cette stratégie ne marchera que si on met les bonnes ressources au bon endroit, point final.",
              meilleure: "b",
              explication: "La version B est directe et incarnée ; la version A se dilue dans un jargon impersonnel.",
            },
            {
              critere: "Laquelle gère le mieux les cas limites ?",
              a: "function diviser(a, b) { return a / b; }",
              b: "function diviser(a, b) { if (b === 0) return null; return a / b; }",
              meilleure: "b",
              explication: "La version B anticipe la division par zéro, un cas limite fréquent et facile à manquer.",
            },
            {
              critere: "Laquelle est une consigne plus précise pour un générateur d'image ?",
              a: "Fais-moi un beau logo moderne.",
              b: "Logo minimaliste, ligne unique, monochrome bleu nuit, sans texte, format carré.",
              meilleure: "b",
              explication: "La version B précise style, composition, palette et format : un résultat bien plus prévisible.",
            },
          ],
        },
      },
    ],
  },
];

const XP = { lecon: 10, quiz: 15, defi: 20, jeu: 25 };

// Normalise un module (qui stocke ses activités par clé : lecon/quiz/defi/jeu)
// en une liste ordonnée d'étapes typées, quel que soit le nombre d'étapes.
function etapesDeModule(module) {
  const etapes = [];
  if (module.lecon) etapes.push({ type: "lecon", ...module.lecon });
  if (module.quiz) etapes.push({ type: "quiz", questions: module.quiz });
  if (module.defi) etapes.push({ type: "defi", ...module.defi });
  if (module.jeu) etapes.push({ type: "jeu", ...module.jeu });
  return etapes;
}

/* ================================================================== */
/* PROGRESSION (persistée via localStorage standard)                  */
/* ================================================================== */

const PROGRESSION_KEY = "levier:progression";

function jourISO(date) {
  return date.toISOString().slice(0, 10);
}

function useProgression() {
  const [xp, setXp] = useState(0);
  const [faites, setFaites] = useState([]); // clés "parcoursId:moduleId:typeEtape"
  const [streak, setStreak] = useState(0);
  const [dernierJour, setDernierJour] = useState(null);
  const [pret, setPret] = useState(false);

  // Chargement initial
  useEffect(() => {
    try {
      const res = localStorage.getItem(PROGRESSION_KEY);
      if (res) {
        const data = JSON.parse(res);
        setXp(data.xp || 0);
        setFaites(data.faites || []);
        setStreak(data.streak || 0);
        setDernierJour(data.dernierJour || null);
      }
    } catch (e) {
      console.warn("Impossible de lire la progression dans localStorage :", e);
    } finally {
      setPret(true);
    }
  }, []);

  // Sauvegarde à chaque changement d'état
  useEffect(() => {
    if (!pret) return;
    try {
      localStorage.setItem(
        PROGRESSION_KEY,
        JSON.stringify({ xp, faites, streak, dernierJour })
      );
    } catch (e) {
      console.warn("Impossible de sauvegarder la progression dans localStorage :", e);
    }
  }, [xp, faites, streak, dernierJour, pret]);

  function estFaite(pid, mid, typeEtape) {
    return faites.includes(`${pid}:${mid}:${typeEtape}`);
  }

  function marquerActivite() {
    const aujourdHui = jourISO(new Date());
    setDernierJour((precedent) => {
      if (precedent === aujourdHui) return precedent;
      const hier = jourISO(new Date(Date.now() - 86400000));
      setStreak((v) => (precedent === hier ? v + 1 : 1));
      return aujourdHui;
    });
  }

  function terminerEtape(pid, mid, typeEtape) {
    const cle = `${pid}:${mid}:${typeEtape}`;
    if (faites.includes(cle)) return;
    setXp((v) => v + XP[typeEtape]);
    setFaites((v) => [...v, cle]);
    marquerActivite();
  }

  function moduleTermine(pid, module) {
    return etapesDeModule(module).every((e) => estFaite(pid, module.id, e.type));
  }

  function parcoursTermine(parcours) {
    return parcours.modules.every((m) => moduleTermine(parcours.id, m));
  }

  const niveau = Math.floor(xp / 100) + 1;
  const xpDansNiveau = xp % 100;

  return { xp, niveau, xpDansNiveau, streak, estFaite, terminerEtape, moduleTermine, parcoursTermine, pret };
}

/* ================================================================== */
/* THÈME (clair/sombre automatique, basé sur le système)                */
/* ================================================================== */

const STYLE_GLOBAL = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
:root {
  --bg: #F5F3EF;
  --surface: #FFFFFF;
  --surface-hover: #FBF9F6;
  --text: #1C2028;
  --muted: #6B7078;
  --accent: #A8763B;
  --accent2: #3E6280;
  --border: rgba(20,20,20,0.09);
  --success-bg: rgba(58,124,80,0.12);
  --success-border: rgba(58,124,80,0.45);
  --success-text: #2E6B48;
  --error-bg: rgba(190,70,60,0.10);
  --error-border: rgba(190,70,60,0.4);
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #14171C;
    --surface: rgba(255,255,255,0.035);
    --surface-hover: rgba(255,255,255,0.06);
    --text: #EDEEF0;
    --muted: #8A8F98;
    --accent: #C89B5C;
    --accent2: #6B8CAE;
    --border: rgba(255,255,255,0.08);
    --success-bg: rgba(200,155,92,0.12);
    --success-border: rgba(200,155,92,0.5);
    --success-text: #C89B5C;
    --error-bg: rgba(200,90,90,0.15);
    --error-border: #C86A5A;
  }
}
* { box-sizing: border-box; }
body { margin: 0; }
.lv-btn { cursor: pointer; transition: transform .15s ease, background .15s ease, border-color .15s ease, box-shadow .15s ease; }
.lv-btn:hover { transform: translateY(-2px); }
.lv-btn:active { transform: translateY(0) scale(0.98); }
.lv-card:hover .lv-card-inner { border-color: var(--accent); box-shadow: 0 8px 24px rgba(0,0,0,0.08); }
button:focus-visible, .lv-btn:focus-visible { outline: 2px solid var(--accent2); outline-offset: 2px; }

@keyframes lv-fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.lv-fade { animation: lv-fade-in .38s cubic-bezier(.22,1,.36,1) both; }

@keyframes lv-pop { 0% { transform: scale(1); } 45% { transform: scale(1.035); } 100% { transform: scale(1); } }
.lv-pop { animation: lv-pop .35s ease; }

@keyframes lv-shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
.lv-shake { animation: lv-shake .3s ease; }

@keyframes lv-stagger-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
.lv-stagger { animation: lv-stagger-in .4s cubic-bezier(.22,1,.36,1) both; }

.lv-hero-glow {
  position: absolute; inset: 0; pointer-events: none; z-index: 0;
  background: radial-gradient(480px circle at var(--mx, 25%) var(--my, 15%), rgba(200,155,92,0.16), transparent 62%);
}
`;

/* ================================================================== */
/* PETITS COMPOSANTS D'INTERFACE                                       */
/* ================================================================== */

function Barre({ valeur, max, couleur }) {
  return (
    <div style={{ width: "100%", height: 6, borderRadius: 3, background: "var(--border)", overflow: "hidden" }}>
      <div style={{ width: `${Math.round((valeur / max) * 100)}%`, height: "100%", background: couleur || "var(--accent)", transition: "width .5s ease" }} />
    </div>
  );
}

function AnneauProgression({ valeur, max, taille }) {
  const t = taille || 36;
  const rayon = (t - 5) / 2;
  const circonference = 2 * Math.PI * rayon;
  const pct = max > 0 ? valeur / max : 0;
  return (
    <svg width={t} height={t} style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
      <circle cx={t / 2} cy={t / 2} r={rayon} fill="none" stroke="var(--border)" strokeWidth="3.5" />
      <circle
        cx={t / 2} cy={t / 2} r={rayon} fill="none" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round"
        strokeDasharray={circonference}
        strokeDashoffset={circonference * (1 - pct)}
        style={{ transition: "stroke-dashoffset .6s cubic-bezier(.22,1,.36,1)" }}
      />
    </svg>
  );
}

function Etiquette({ children }) {
  return (
    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5, letterSpacing: "0.06em", color: "var(--muted)" }}>
      {children}
    </span>
  );
}

/* ================================================================== */
/* ÉCRAN D'ACCUEIL : liste des parcours                                 */
/* ================================================================== */

function Accueil({ progression, onOuvrirParcours, onReprendre, recommande }) {
  const heroRef = useRef(null);

  function bougerSouris(e) {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  }

  const prochain = (() => {
    for (const p of PARCOURS) {
      for (const m of p.modules) {
        if (!progression.moduleTermine(p.id, m)) return { parcours: p, module: m };
      }
    }
    return null;
  })();

  return (
    <div style={{ maxWidth: 940, margin: "0 auto", padding: "0 24px 80px" }}>
      <section
        ref={heroRef}
        onMouseMove={bougerSouris}
        style={{ position: "relative", padding: "56px 28px 40px", margin: "0 -28px 8px", overflow: "hidden", borderRadius: 24 }}
      >
        <div className="lv-hero-glow" />
        <div style={{ position: "relative", zIndex: 1 }}>
          <Etiquette>MAÎTRISER L'USAGE DE L'IA</Etiquette>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(2.2rem, 4.5vw, 3.2rem)", lineHeight: 1.04, color: "var(--text)", margin: "14px 0 0" }}>
            Levier
          </h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16.5, lineHeight: 1.55, color: "var(--muted)", marginTop: 14, maxWidth: 520 }}>
            Six parcours pour choisir le bon outil, construire un vrai flux de travail avec l'IA,
            et obtenir des résultats nettement meilleurs. Leçons, quiz, défis et jeux, à votre rythme.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 26, flexWrap: "wrap" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "var(--accent)", fontWeight: 500 }}>
              Niveau {progression.niveau}
            </span>
            <div style={{ width: 140 }}>
              <Barre valeur={progression.xpDansNiveau} max={100} />
            </div>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "var(--muted)" }}>{progression.xp} XP</span>
            {progression.streak >= 2 && (
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "var(--muted)" }}>🔥 {progression.streak} jours</span>
            )}
          </div>
        </div>
      </section>

      {prochain && progression.xp > 0 && (
        <div className="lv-fade" style={{
          background: "var(--surface)", border: "1px solid var(--accent)", borderRadius: 14,
          padding: "16px 22px", marginBottom: 24, display: "flex", alignItems: "center",
          justifyContent: "space-between", gap: 14, flexWrap: "wrap",
        }}>
          <div>
            <Etiquette>REPRENDRE</Etiquette>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "var(--text)", marginTop: 4 }}>
              {prochain.module.titre} <span style={{ color: "var(--muted)", fontWeight: 400 }}>· {prochain.parcours.titre}</span>
            </div>
          </div>
          <button onClick={() => onReprendre(prochain.parcours, prochain.module)} className="lv-btn" style={{ ...boutonPrincipal, marginTop: 0, padding: "10px 22px", fontSize: 14 }}>
            Continuer
          </button>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {PARCOURS.map((p, pi) => {
          const total = p.modules.length;
          const faits = p.modules.filter((m) => progression.moduleTermine(p.id, m)).length;
          const termine = faits === total;
          const estRecommande = recommande === p.id && faits === 0;
          return (
            <div key={p.id} className="lv-card lv-btn lv-stagger" style={{ animationDelay: `${pi * 0.05}s` }} onClick={() => onOuvrirParcours(p)}>
              <div
                className="lv-card-inner"
                style={{
                  background: "var(--surface)",
                  border: `1px solid ${termine ? "var(--success-border)" : estRecommande ? "var(--accent2)" : "var(--border)"}`,
                  borderRadius: 16,
                  padding: "22px 22px 20px",
                  height: "100%",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <Etiquette>{p.numero}</Etiquette>
                  {termine ? (
                    <span style={{ color: "var(--accent)", fontSize: 16 }}>✓ diplôme</span>
                  ) : estRecommande ? (
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "var(--accent2)", border: "1px solid var(--accent2)", borderRadius: 5, padding: "1px 6px" }}>
                      RECOMMANDÉ
                    </span>
                  ) : null}
                </div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 19, color: "var(--text)", margin: "10px 0 6px" }}>
                  {p.titre}
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13.5, color: "var(--muted)", margin: "0 0 18px", lineHeight: 1.45 }}>
                  {p.description}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <AnneauProgression valeur={faits} max={total} taille={32} />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--muted)" }}>{faits}/{total} modules</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ================================================================== */
/* ÉCRAN PARCOURS : liste des modules + diplôme                        */
/* ================================================================== */

function VueParcours({ parcours, progression, onOuvrirModule, onRetour }) {
  const termine = progression.parcoursTermine(parcours);
  return (
    <div style={{ maxWidth: 780, margin: "0 auto", padding: "40px 24px 80px" }}>
      <button onClick={onRetour} className="lv-btn" style={{ background: "none", border: "none", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif", fontSize: 14, padding: 0, marginBottom: 26 }}>
        ← Tous les parcours
      </button>
      <Etiquette>PARCOURS {parcours.numero}</Etiquette>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 30, color: "var(--text)", margin: "10px 0 8px" }}>
        {parcours.titre}
      </h2>
      <p style={{ fontFamily: "'DM Sans', sans-serif", color: "var(--muted)", fontSize: 15, marginBottom: 32 }}>
        {parcours.description}
      </p>

      {termine && (
        <div style={{ background: "var(--success-bg)", border: "1px solid var(--success-border)", borderRadius: 14, padding: "20px 24px", marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "var(--text)" }}>Parcours terminé</div>
            <button
              onClick={() => telechargerDiplome(parcours)}
              className="lv-btn"
              style={{ background: "none", border: "none", color: "var(--accent2)", fontFamily: "'DM Sans', sans-serif", fontSize: 13.5, textDecoration: "underline", cursor: "pointer", padding: 0, marginTop: 4 }}
            >
              Télécharger le diplôme
            </button>
          </div>
          <span style={{ fontSize: 22 }}>🎓</span>
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {parcours.modules.map((m, i) => {
          const etapes = etapesDeModule(m);
          const precedent = i === 0 || progression.moduleTermine(parcours.id, parcours.modules[i - 1]);
          const fait = progression.moduleTermine(parcours.id, m);
          const verrouille = !precedent && !fait;
          const etapesFaites = etapes.filter((e) => progression.estFaite(parcours.id, m.id, e.type)).length;
          const libelles = etapes.map((e) => ({ lecon: "Leçon", quiz: "Quiz", defi: "Défi", jeu: "Jeu" }[e.type])).join(" · ");
          return (
            <div
              key={m.id}
              onClick={() => !verrouille && onOuvrirModule(m)}
              className={verrouille ? "" : "lv-btn lv-stagger"}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
                background: "var(--surface)", border: `1px solid ${fait ? "var(--success-border)" : m.bonus ? "var(--accent2)" : "var(--border)"}`,
                borderRadius: 12, padding: "16px 20px", opacity: verrouille ? 0.45 : 1,
                cursor: verrouille ? "default" : "pointer", animationDelay: `${i * 0.05}s`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{
                  width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                  background: fait ? "var(--accent)" : "var(--border)", color: fait ? "#FFFFFF" : "var(--muted)",
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 13, flexShrink: 0,
                }}>
                  {fait ? "✓" : i + 1}
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 15, color: "var(--text)" }}>{m.titre}</div>
                    {m.bonus && (
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: "var(--accent2)", border: "1px solid var(--accent2)", borderRadius: 5, padding: "1px 6px" }}>
                        BONUS
                      </span>
                    )}
                  </div>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5, color: "var(--muted)", marginTop: 3 }}>
                    {verrouille ? "Verrouillé" : fait ? `Terminé · rejouable` : `${etapesFaites}/${etapes.length} étapes · ${libelles}`}
                  </div>
                </div>
              </div>
              {!verrouille && <span style={{ color: "var(--muted)", fontSize: 15 }}>→</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ================================================================== */
/* UTILITAIRES PARTAGÉS                                                 */
/* ================================================================== */

function melanger(arr) {
  const copie = [...arr];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

function jouerSonSucces() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25].forEach((freq, i) => {
      const debut = ctx.currentTime + i * 0.12;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, debut);
      gain.gain.linearRampToValueAtTime(0.07, debut + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, debut + 0.35);
      osc.connect(gain).connect(ctx.destination);
      osc.start(debut);
      osc.stop(debut + 0.4);
    });
  } catch (e) {
    /* audio non disponible dans ce contexte */
  }
}

function telechargerDiplome(parcours) {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#14171C";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#C89B5C";
    ctx.lineWidth = 3;
    ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);
    ctx.strokeStyle = "rgba(200,155,92,0.4)";
    ctx.lineWidth = 1;
    ctx.strokeRect(58, 58, canvas.width - 116, canvas.height - 116);
    ctx.textAlign = "center";
    ctx.fillStyle = "#8A8F98";
    ctx.font = "20px monospace";
    ctx.fillText("L E V I E R   ·   D I P L Ô M E   D E   P A R C O U R S", canvas.width / 2, 190);
    ctx.fillStyle = "#EDEEF0";
    ctx.font = "700 54px Georgia, serif";
    ctx.fillText(parcours.titre, canvas.width / 2, 290);
    ctx.fillStyle = "#B7BCC4";
    ctx.font = "22px Georgia, serif";
    ctx.fillText(parcours.description, canvas.width / 2, 345);
    ctx.fillStyle = "#C89B5C";
    ctx.font = "18px monospace";
    const date = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    ctx.fillText(`Délivré le ${date}`, canvas.width / 2, 630);
    const lien = document.createElement("a");
    lien.download = `diplome-${parcours.id}.png`;
    lien.href = canvas.toDataURL("image/png");
    lien.click();
  } catch (e) {
    /* génération du diplôme indisponible */
  }
}

function Fade({ cle, children }) {
  return <div key={cle} className="lv-fade">{children}</div>;
}

const boutonPrincipal = {
  marginTop: 28, background: "var(--accent)", color: "#FFFFFF", border: "none",
  borderRadius: 10, padding: "13px 26px", fontFamily: "'DM Sans', sans-serif",
  fontWeight: 600, fontSize: 15, display: "block",
};

const boutonSecondaire = {
  background: "var(--surface)", color: "var(--text)", border: "1px solid var(--accent2)",
  borderRadius: 10, padding: "14px 18px", fontFamily: "'DM Sans', sans-serif",
  fontWeight: 600, fontSize: 15,
};

const styleConsigne = { fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "var(--muted)", lineHeight: 1.5 };
const styleOption = { textAlign: "left", padding: "12px 16px", borderRadius: 10, color: "var(--text)", fontFamily: "'DM Sans', sans-serif", fontSize: 14.5, width: "100%" };

/* ================================================================== */
/* ÉTAPES GÉNÉRIQUES : leçon, quiz, défi                                */
/* ================================================================== */

function LeconEtape({ etape, onTerminer }) {
  return (
    <div>
      {etape.paragraphes.map((p, i) => (
        <p key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, lineHeight: 1.65, color: "var(--text)", marginBottom: 16 }}>{p}</p>
      ))}
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "18px 20px", marginTop: 22 }}>
        <Etiquette>À RETENIR</Etiquette>
        <ul style={{ margin: "10px 0 0", paddingLeft: 18 }}>
          {etape.points.map((pt, i) => (
            <li key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14.5, color: "var(--text)", marginBottom: 6, lineHeight: 1.5 }}>{pt}</li>
          ))}
        </ul>
      </div>
      <button onClick={onTerminer} className="lv-btn" style={boutonPrincipal}>Continuer</button>
    </div>
  );
}

function QuizEtape({ etape, onTerminer }) {
  const [questions] = useState(() =>
    etape.questions.map((q) => {
      const indices = melanger(q.options.map((_, i) => i));
      return { ...q, options: indices.map((i) => q.options[i]), bonne: indices.indexOf(q.bonne) };
    })
  );
  const [reponses, setReponses] = useState({});
  function choisir(qi, oi) {
    if (reponses[qi] !== undefined) return;
    setReponses((v) => ({ ...v, [qi]: oi }));
  }
  const termine = Object.keys(reponses).length === questions.length;

  function continuer() {
    const erreurs = questions
      .filter((q, qi) => reponses[qi] !== q.bonne)
      .map((q) => ({ texte: q.q, explication: q.explication }));
    onTerminer(erreurs);
  }

  return (
    <div>
      {questions.map((q, qi) => {
        const choisi = reponses[qi];
        const repondu = choisi !== undefined;
        return (
          <div key={qi} style={{ marginBottom: 26 }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 15.5, color: "var(--text)", marginBottom: 12 }}>
              {qi + 1}. {q.q}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {q.options.map((opt, oi) => {
                const estBonne = oi === q.bonne;
                let bg = "var(--surface)", border = "var(--border)";
                if (repondu && oi === choisi) {
                  bg = estBonne ? "var(--success-bg)" : "var(--error-bg)";
                  border = estBonne ? "var(--success-border)" : "var(--error-border)";
                } else if (repondu && estBonne) {
                  bg = "var(--success-bg)"; border = "var(--success-border)";
                }
                return (
                  <button
                    key={oi}
                    onClick={() => choisir(qi, oi)}
                    disabled={repondu}
                    className={repondu && oi === choisi && !estBonne ? "lv-shake" : ""}
                    style={{ ...styleOption, background: bg, border: `1px solid ${border}`, cursor: repondu ? "default" : "pointer" }}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {repondu && (
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13.5, color: "var(--muted)", marginTop: 10, lineHeight: 1.5 }}>{q.explication}</p>
            )}
          </div>
        );
      })}
      <button onClick={continuer} disabled={!termine} className="lv-btn" style={{ ...boutonPrincipal, opacity: termine ? 1 : 0.4, cursor: termine ? "pointer" : "default" }}>
        Continuer
      </button>
    </div>
  );
}

function DefiEtape({ etape, onTerminer }) {
  const [choixMelanges] = useState(() => melanger(etape.choix));
  const [choix, setChoix] = useState(null);

  function continuer() {
    const c = choixMelanges[choix];
    onTerminer(c && !c.correct ? [{ texte: etape.scenario, explication: etape.feedback }] : []);
  }

  return (
    <div>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, lineHeight: 1.6, color: "var(--text)", marginBottom: 20 }}>{etape.scenario}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {choixMelanges.map((c, ci) => {
          let bg = "var(--surface)", border = "var(--border)";
          if (choix !== null && ci === choix) {
            bg = c.correct ? "var(--success-bg)" : "var(--error-bg)";
            border = c.correct ? "var(--success-border)" : "var(--error-border)";
          } else if (choix !== null && c.correct) {
            bg = "var(--success-bg)"; border = "var(--success-border)";
          }
          return (
            <button
              key={ci}
              onClick={() => choix === null && setChoix(ci)}
              disabled={choix !== null}
              className={choix === ci && !c.correct ? "lv-shake" : ""}
              style={{ ...styleOption, padding: "13px 16px", background: bg, border: `1px solid ${border}`, cursor: choix !== null ? "default" : "pointer" }}
            >
              {c.texte}
            </button>
          );
        })}
      </div>
      {choix !== null && (
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "var(--muted)", marginTop: 14, lineHeight: 1.55 }}>{etape.feedback}</p>
      )}
      <button onClick={continuer} disabled={choix === null} className="lv-btn" style={{ ...boutonPrincipal, opacity: choix !== null ? 1 : 0.4, cursor: choix !== null ? "pointer" : "default" }}>
        Continuer
      </button>
    </div>
  );
}

/* ================================================================== */
/* JEUX BONUS : 6 mécaniques distinctes, une par parcours               */
/* ================================================================== */

function JeuChasse({ etape, onTerminer }) {
  const [selection, setSelection] = useState([]);
  const [valide, setValide] = useState(false);
  function toggle(i) {
    if (valide) return;
    setSelection((v) => (v.includes(i) ? v.filter((x) => x !== i) : [...v, i]));
  }
  const nbFausses = etape.phrases.filter((p) => p.fausse).length;
  const trouvees = etape.phrases.filter((p, i) => p.fausse && selection.includes(i)).length;
  return (
    <div>
      <p style={styleConsigne}>{etape.consigne}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 16 }}>
        {etape.phrases.map((p, i) => {
          const sel = selection.includes(i);
          let bg = "var(--surface)", border = "var(--border)";
          if (valide) {
            if (p.fausse && sel) { bg = "var(--success-bg)"; border = "var(--success-border)"; }
            else if (p.fausse && !sel) { bg = "var(--error-bg)"; border = "var(--error-border)"; }
            else if (!p.fausse && sel) { bg = "var(--error-bg)"; border = "var(--error-border)"; }
          } else if (sel) {
            border = "var(--accent2)"; bg = "var(--surface-hover)";
          }
          return (
            <div key={i}>
              <button onClick={() => toggle(i)} disabled={valide} style={{ ...styleOption, background: bg, border: `1px solid ${border}`, cursor: valide ? "default" : "pointer" }}>
                {p.texte}
              </button>
              {valide && p.fausse && (
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "var(--muted)", margin: "4px 0 0 4px", lineHeight: 1.45 }}>{p.note}</p>
              )}
            </div>
          );
        })}
      </div>
      {!valide ? (
        <button onClick={() => setValide(true)} className="lv-btn" style={boutonPrincipal}>Valider mes réponses</button>
      ) : (
        <>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "var(--accent)", marginTop: 16 }}>
            {trouvees}/{nbFausses} hallucinations repérées
          </p>
          <button onClick={onTerminer} className="lv-btn lv-pop" style={boutonPrincipal}>Continuer</button>
        </>
      )}
    </div>
  );
}

function JeuAssociation({ etape, onTerminer }) {
  const [taches] = useState(() => melanger(etape.paires));
  const [outils] = useState(() => melanger(etape.paires));
  const [tacheChoisie, setTacheChoisie] = useState(null);
  const [resolues, setResolues] = useState([]);
  const [erreur, setErreur] = useState(null);

  function choisirTache(t) {
    if (resolues.includes(t.tache)) return;
    setTacheChoisie(t);
    setErreur(null);
  }
  function choisirOutil(o) {
    if (!tacheChoisie || resolues.includes(o.tache)) return;
    if (o.tache === tacheChoisie.tache) {
      setResolues((v) => [...v, o.tache]);
      setTacheChoisie(null);
    } else {
      setErreur(o.outil);
      setTimeout(() => setErreur(null), 450);
    }
  }
  const termine = resolues.length === etape.paires.length;

  return (
    <div>
      <p style={styleConsigne}>{etape.consigne} · {resolues.length}/{etape.paires.length}</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {taches.map((t) => {
            const resolu = resolues.includes(t.tache);
            const sel = tacheChoisie?.tache === t.tache;
            return (
              <button key={t.tache} onClick={() => choisirTache(t)} disabled={resolu} style={{
                ...styleOption,
                background: resolu ? "var(--success-bg)" : sel ? "var(--surface-hover)" : "var(--surface)",
                border: `1px solid ${resolu ? "var(--success-border)" : sel ? "var(--accent2)" : "var(--border)"}`,
                color: resolu ? "var(--success-text)" : "var(--text)",
                cursor: resolu ? "default" : "pointer", opacity: resolu ? 0.7 : 1,
              }}>
                {t.tache}
              </button>
            );
          })}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {outils.map((o) => {
            const resolu = resolues.includes(o.tache);
            const err = erreur === o.outil;
            return (
              <button key={o.outil} onClick={() => choisirOutil(o)} disabled={resolu} className={err ? "lv-shake" : ""} style={{
                ...styleOption,
                background: resolu ? "var(--success-bg)" : err ? "var(--error-bg)" : "var(--surface)",
                border: `1px solid ${resolu ? "var(--success-border)" : err ? "var(--error-border)" : "var(--border)"}`,
                color: resolu ? "var(--success-text)" : "var(--text)",
                cursor: resolu ? "default" : "pointer", opacity: resolu ? 0.7 : 1,
              }}>
                {o.outil}
              </button>
            );
          })}
        </div>
      </div>
      {termine && <button onClick={onTerminer} className="lv-btn lv-pop" style={boutonPrincipal}>Continuer</button>}
    </div>
  );
}

function JeuSequence({ etape, onTerminer }) {
  const [dispo] = useState(() => melanger(etape.etapesMelangees.map((texte, id) => ({ texte, id }))));
  const [ordre, setOrdre] = useState([]);
  const [valide, setValide] = useState(false);

  function ajouter(item) {
    if (valide || ordre.some((o) => o.id === item.id)) return;
    setOrdre((v) => [...v, item]);
  }
  function retirer(item) {
    if (valide) return;
    setOrdre((v) => v.filter((o) => o.id !== item.id));
  }
  const complet = ordre.length === etape.etapesMelangees.length;
  const nbCorrect = valide ? ordre.filter((o, i) => o.texte === etape.ordreCorrect[i]).length : 0;

  return (
    <div>
      <p style={styleConsigne}>{etape.consigne}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 16 }}>
        {ordre.map((o, i) => {
          let border = "var(--border)", bg = "var(--surface)";
          if (valide) {
            const correct = o.texte === etape.ordreCorrect[i];
            border = correct ? "var(--success-border)" : "var(--error-border)";
            bg = correct ? "var(--success-bg)" : "var(--error-bg)";
          }
          return (
            <button key={o.id} onClick={() => retirer(o)} disabled={valide} style={{
              ...styleOption, display: "flex", alignItems: "center", gap: 10, background: bg, border: `1px solid ${border}`,
              cursor: valide ? "default" : "pointer",
            }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "var(--accent)" }}>{i + 1}</span>
              {o.texte}
            </button>
          );
        })}
      </div>
      {!complet && (
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: ordre.length ? 14 : 0 }}>
          {dispo.filter((d) => !ordre.some((o) => o.id === d.id)).map((d) => (
            <button key={d.id} onClick={() => ajouter(d)} style={{ ...styleOption, background: "var(--surface)", border: "1px dashed var(--border)", color: "var(--muted)", cursor: "pointer" }}>
              + {d.texte}
            </button>
          ))}
        </div>
      )}
      {complet && !valide && (
        <button onClick={() => setValide(true)} className="lv-btn" style={boutonPrincipal}>Valider l'ordre</button>
      )}
      {valide && (
        <>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "var(--accent)", marginTop: 16 }}>
            {nbCorrect}/{etape.ordreCorrect.length} bien placées
          </p>
          <button onClick={onTerminer} className="lv-btn lv-pop" style={boutonPrincipal}>Continuer</button>
        </>
      )}
    </div>
  );
}

function JeuReflexe({ etape, onTerminer }) {
  const duree = etape.dureeParItem || 5;
  const [index, setIndex] = useState(0);
  const [restant, setRestant] = useState(duree);
  const [score, setScore] = useState(0);
  const [dernier, setDernier] = useState(null);
  const [fini, setFini] = useState(false);

  useEffect(() => {
    if (fini || dernier) return;
    if (restant <= 0) { setDernier("temps"); return; }
    const t = setTimeout(() => setRestant((v) => Math.max(0, v - 0.1)), 100);
    return () => clearTimeout(t);
  }, [restant, dernier, fini]);

  function repondre(reponseVerifier) {
    if (dernier) return;
    const item = etape.items[index];
    const bon = reponseVerifier === item.aVerifier;
    if (bon) setScore((v) => v + 1);
    setDernier(bon ? "bon" : "mauvais");
  }
  function suivant() {
    if (index + 1 < etape.items.length) {
      setIndex((v) => v + 1);
      setRestant(duree);
      setDernier(null);
    } else {
      setFini(true);
    }
  }

  if (fini) {
    return (
      <div style={{ textAlign: "center" }}>
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, color: "var(--accent)" }}>{score}/{etape.items.length} bonnes décisions</p>
        <button onClick={onTerminer} className="lv-btn lv-pop" style={boutonPrincipal}>Continuer</button>
      </div>
    );
  }

  const item = etape.items[index];
  return (
    <div key={index} className="lv-fade">
      <p style={styleConsigne}>{etape.consigne}</p>
      <div style={{ marginTop: 16 }}>
        <Barre valeur={restant} max={duree} couleur={restant < duree * 0.3 ? "var(--error-border)" : "var(--accent)"} />
      </div>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 17, lineHeight: 1.6, color: "var(--text)", margin: "22px 0 24px" }}>
        {item.texte}
      </p>
      {!dernier ? (
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => repondre(true)} className="lv-btn" style={{ ...boutonSecondaire, flex: 1 }}>À vérifier</button>
          <button onClick={() => repondre(false)} className="lv-btn" style={{ ...boutonSecondaire, flex: 1 }}>Acceptable</button>
        </div>
      ) : (
        <>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: dernier === "bon" ? "var(--success-text)" : "var(--muted)", marginBottom: 16 }}>
            {dernier === "temps" ? "Temps écoulé." : dernier === "bon" ? "Bonne décision." : "Ce n'était pas la bonne décision."} Cette affirmation était {item.aVerifier ? "à vérifier" : "acceptable telle quelle"}.
          </p>
          <button onClick={suivant} className="lv-btn" style={boutonPrincipal}>{index + 1 < etape.items.length ? "Suivant" : "Voir le score"}</button>
        </>
      )}
    </div>
  );
}

function JeuTri({ etape, onTerminer }) {
  const [tacheChoisie, setTacheChoisie] = useState(null);
  const [assignations, setAssignations] = useState({});
  const [erreur, setErreur] = useState(null);

  function choisirTache(t) {
    if (assignations[t.texte]) return;
    setTacheChoisie(t);
  }
  function choisirBac(catIndex) {
    if (!tacheChoisie) return;
    const correct = tacheChoisie.categorie === catIndex;
    setAssignations((v) => ({ ...v, [tacheChoisie.texte]: { categorie: catIndex, correct } }));
    if (!correct) { setErreur(catIndex); setTimeout(() => setErreur(null), 450); }
    setTacheChoisie(null);
  }
  const termine = Object.keys(assignations).length === etape.taches.length;
  const bonnes = Object.values(assignations).filter((a) => a.correct).length;

  return (
    <div>
      <p style={styleConsigne}>{etape.consigne}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 16 }}>
        {etape.taches.map((t) => {
          const assignee = assignations[t.texte];
          const sel = tacheChoisie?.texte === t.texte;
          return (
            <button key={t.texte} onClick={() => choisirTache(t)} disabled={!!assignee} style={{
              ...styleOption,
              background: assignee ? (assignee.correct ? "var(--success-bg)" : "var(--error-bg)") : "var(--surface)",
              border: `1px solid ${assignee ? (assignee.correct ? "var(--success-border)" : "var(--error-border)") : sel ? "var(--accent2)" : "var(--border)"}`,
              cursor: assignee ? "default" : "pointer",
            }}>
              {t.texte}{assignee ? ` — ${etape.bacs[assignee.categorie]}` : ""}
            </button>
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
        {etape.bacs.map((nom, ci) => (
          <button key={nom} onClick={() => choisirBac(ci)} disabled={!tacheChoisie} className={erreur === ci ? "lv-shake" : ""} style={{
            flex: 1, padding: "16px", borderRadius: 12,
            background: tacheChoisie ? "var(--surface-hover)" : "var(--surface)",
            border: `1px dashed ${tacheChoisie ? "var(--accent2)" : "var(--border)"}`,
            color: "var(--text)", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 14,
            cursor: tacheChoisie ? "pointer" : "default", opacity: tacheChoisie ? 1 : 0.55,
          }}>
            {nom}
          </button>
        ))}
      </div>
      {termine && (
        <>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "var(--accent)", marginTop: 16 }}>{bonnes}/{etape.taches.length} bien triées</p>
          <button onClick={onTerminer} className="lv-btn lv-pop" style={boutonPrincipal}>Continuer</button>
        </>
      )}
    </div>
  );
}

function JeuDuel({ etape, onTerminer }) {
  const [ordres] = useState(() => etape.duels.map(() => (Math.random() < 0.5 ? ["a", "b"] : ["b", "a"])));
  const [index, setIndex] = useState(0);
  const [choix, setChoix] = useState(null);
  const [score, setScore] = useState(0);
  const [fini, setFini] = useState(false);
  const duel = etape.duels[index];
  const ordre = ordres[index];

  function choisir(lettre) {
    if (choix) return;
    setChoix(lettre);
    if (lettre === duel.meilleure) setScore((v) => v + 1);
  }
  function suivant() {
    if (index + 1 < etape.duels.length) { setIndex((v) => v + 1); setChoix(null); }
    else setFini(true);
  }

  if (fini) {
    return (
      <div style={{ textAlign: "center" }}>
        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 14, color: "var(--accent)" }}>{score}/{etape.duels.length} duels gagnés</p>
        <button onClick={onTerminer} className="lv-btn lv-pop" style={boutonPrincipal}>Continuer</button>
      </div>
    );
  }

  return (
    <div key={index} className="lv-fade">
      <p style={styleConsigne}>{duel.critere}</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 18 }}>
        {ordre.map((lettre) => {
          const estChoix = choix === lettre;
          const estMeilleure = duel.meilleure === lettre;
          let bg = "var(--surface)", border = "var(--border)";
          if (choix) {
            if (estMeilleure) { bg = "var(--success-bg)"; border = "var(--success-border)"; }
            else if (estChoix) { bg = "var(--error-bg)"; border = "var(--error-border)"; }
          }
          return (
            <button key={lettre} onClick={() => choisir(lettre)} disabled={!!choix} className={estChoix && !estMeilleure ? "lv-shake" : ""} style={{
              ...styleOption, padding: "16px 18px", borderRadius: 12, background: bg, border: `1px solid ${border}`,
              fontFamily: duel[lettre].startsWith("function") ? "'JetBrains Mono', monospace" : "'DM Sans', sans-serif",
              fontSize: 14, lineHeight: 1.5, cursor: choix ? "default" : "pointer",
            }}>
              <Etiquette>{lettre.toUpperCase()}</Etiquette>
              <div style={{ marginTop: 6 }}>{duel[lettre]}</div>
            </button>
          );
        })}
      </div>
      {choix && (
        <>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "var(--muted)", marginTop: 16, lineHeight: 1.55 }}>{duel.explication}</p>
          <button onClick={suivant} className="lv-btn" style={boutonPrincipal}>{index + 1 < etape.duels.length ? "Duel suivant" : "Voir le score"}</button>
        </>
      )}
    </div>
  );
}

function JeuEtape({ etape, onTerminer }) {
  switch (etape.variante) {
    case "chasse": return <JeuChasse etape={etape} onTerminer={onTerminer} />;
    case "association": return <JeuAssociation etape={etape} onTerminer={onTerminer} />;
    case "sequence": return <JeuSequence etape={etape} onTerminer={onTerminer} />;
    case "reflexe": return <JeuReflexe etape={etape} onTerminer={onTerminer} />;
    case "tri": return <JeuTri etape={etape} onTerminer={onTerminer} />;
    case "duel": return <JeuDuel etape={etape} onTerminer={onTerminer} />;
    default: return null;
  }
}

/* ================================================================== */
/* ÉCRAN MODULE : moteur générique (leçon, quiz, défi, jeu)              */
/* ================================================================== */

function VueModule({ parcours, module, progression, onRetour }) {
  const etapes = etapesDeModule(module);
  const [index, setIndex] = useState(0);
  const [fini, setFini] = useState(false);
  const [recap, setRecap] = useState([]);
  const courant = etapes[index];
  const totalXP = etapes.reduce((s, e) => s + XP[e.type], 0);

  function suivant(erreurs) {
    progression.terminerEtape(parcours.id, module.id, courant.type);
    if (Array.isArray(erreurs) && erreurs.length) setRecap((v) => [...v, ...erreurs]);
    if (index + 1 < etapes.length) setIndex((v) => v + 1);
    else setFini(true);
  }

  useEffect(() => {
    if (fini) jouerSonSucces();
  }, [fini]);

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "40px 24px 90px" }}>
      <button onClick={onRetour} className="lv-btn" style={{ background: "none", border: "none", color: "var(--muted)", fontFamily: "'DM Sans', sans-serif", fontSize: 14, padding: 0, marginBottom: 22 }}>
        ← {parcours.titre}
      </button>

      {!fini && (
        <div style={{ display: "flex", gap: 8, marginBottom: 30 }}>
          {etapes.map((e, i) => (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= index ? "var(--accent)" : "var(--border)", transition: "background .3s ease" }} />
          ))}
        </div>
      )}

      <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 24, color: "var(--text)", margin: "0 0 26px" }}>
        {module.titre}
      </h2>

      {!fini && (
        <Fade cle={index}>
          {courant.type === "lecon" && <LeconEtape etape={courant} onTerminer={suivant} />}
          {courant.type === "quiz" && <QuizEtape etape={courant} onTerminer={suivant} />}
          {courant.type === "defi" && <DefiEtape etape={courant} onTerminer={suivant} />}
          {courant.type === "jeu" && <JeuEtape etape={courant} onTerminer={suivant} />}
        </Fade>
      )}

      {fini && (
        <div className="lv-fade" style={{ textAlign: "center", padding: "20px 0" }}>
          <Etiquette>MODULE TERMINÉ</Etiquette>
          <p style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 22, color: "var(--text)", margin: "14px 0 8px" }}>
            +{totalXP} XP au total
          </p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "var(--muted)", marginBottom: recap.length ? 20 : 26 }}>
            Toutes les étapes validées pour «&nbsp;{module.titre}&nbsp;».
          </p>
          {recap.length > 0 && (
            <div style={{ textAlign: "left", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 20px", marginBottom: 26 }}>
              <Etiquette>POINTS À REVOIR</Etiquette>
              <ul style={{ margin: "10px 0 0", paddingLeft: 18 }}>
                {recap.map((r, i) => (
                  <li key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13.5, color: "var(--text)", marginBottom: 8, lineHeight: 1.45 }}>
                    <strong style={{ fontWeight: 600 }}>{r.texte}</strong>
                    <br />
                    <span style={{ color: "var(--muted)" }}>{r.explication}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <button onClick={onRetour} className="lv-btn" style={boutonPrincipal}>
            Retour au parcours
          </button>
        </div>
      )}
    </div>
  );
}

/* ================================================================== */
/* ONBOARDING : court test de positionnement, une seule fois            */
/* ================================================================== */

const styleOptionOnboarding = {
  textAlign: "left", padding: "14px 18px", borderRadius: 12, background: "var(--surface)",
  border: "1px solid var(--border)", color: "var(--text)", fontFamily: "'DM Sans', sans-serif",
  fontSize: 15, cursor: "pointer",
};

function Onboarding({ onTerminer }) {
  const [etape, setEtape] = useState(0);
  const [debutant, setDebutant] = useState(false);

  const objectifs = [
    { texte: "Comprendre les bases", parcours: "comprendre" },
    { texte: "Mieux choisir mes outils", parcours: "outils" },
    { texte: "Produire de meilleurs résultats", parcours: "qualite" },
    { texte: "Garder l'esprit critique", parcours: "verifier" },
  ];

  function choisirNiveau(estDebutant) {
    setDebutant(estDebutant);
    setEtape(1);
  }

  function choisirObjectif(o) {
    onTerminer(debutant ? "comprendre" : o.parcours);
  }

  return (
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "100px 24px" }}>
      <Etiquette>UN COURT TEST POUR COMMENCER</Etiquette>
      {etape === 0 && (
        <div className="lv-fade">
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: "var(--text)", margin: "14px 0 24px" }}>
            Où en êtes-vous avec l'IA ?
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <button onClick={() => choisirNiveau(true)} className="lv-btn" style={styleOptionOnboarding}>Débutant, je découvre encore</button>
            <button onClick={() => choisirNiveau(false)} className="lv-btn" style={styleOptionOnboarding}>À l'aise, usage régulier</button>
          </div>
        </div>
      )}
      {etape === 1 && (
        <div key="1" className="lv-fade">
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 26, color: "var(--text)", margin: "14px 0 24px" }}>
            Qu'aimeriez-vous améliorer en premier ?
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {objectifs.map((o) => (
              <button key={o.texte} onClick={() => choisirObjectif(o)} className="lv-btn" style={styleOptionOnboarding}>{o.texte}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ================================================================== */
/* APP RACINE                                                           */
/* ================================================================== */

export default function App() {
  const progression = useProgression();
  const [vue, setVue] = useState("accueil");
  const [parcoursActif, setParcoursActif] = useState(null);
  const [moduleActif, setModuleActif] = useState(null);
  const [onboardingCharge, setOnboardingCharge] = useState(false);
  const [onboardingFait, setOnboardingFait] = useState(true);
  const [recommande, setRecommande] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await window.storage?.get("levier:onboarding");
        if (res?.value) {
          const data = JSON.parse(res.value);
          setOnboardingFait(!!data.fait);
          setRecommande(data.recommande || null);
        } else {
          setOnboardingFait(false);
        }
      } catch (e) {
        setOnboardingFait(false);
      } finally {
        setOnboardingCharge(true);
      }
    })();
  }, []);

  function terminerOnboarding(recommandeId) {
    setRecommande(recommandeId);
    setOnboardingFait(true);
    window.storage?.set("levier:onboarding", JSON.stringify({ fait: true, recommande: recommandeId })).catch(() => {});
  }

  function reprendre(p, m) {
    setParcoursActif(p);
    setModuleActif(m);
    setVue("module");
  }

  if (!progression.pret || !onboardingCharge) return null;

  if (!onboardingFait) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
        <style>{STYLE_GLOBAL}</style>
        <Onboarding onTerminer={terminerOnboarding} />
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <style>{STYLE_GLOBAL}</style>
      <header style={{ maxWidth: 940, margin: "0 auto", padding: "24px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div
          onClick={() => { setVue("accueil"); setParcoursActif(null); setModuleActif(null); }}
          style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 17, color: "var(--text)", cursor: "pointer" }}
        >
          Levier
        </div>
        <Etiquette>{progression.xp} XP · Niv. {progression.niveau}</Etiquette>
      </header>

      {vue === "accueil" && (
        <Accueil
          progression={progression}
          onOuvrirParcours={(p) => { setParcoursActif(p); setVue("parcours"); }}
          onReprendre={reprendre}
          recommande={recommande}
        />
      )}

      {vue === "parcours" && parcoursActif && (
        <VueParcours
          parcours={parcoursActif}
          progression={progression}
          onOuvrirModule={(m) => { setModuleActif(m); setVue("module"); }}
          onRetour={() => setVue("accueil")}
        />
      )}

      {vue === "module" && parcoursActif && moduleActif && (
        <VueModule
          key={moduleActif.id}
          parcours={parcoursActif}
          module={moduleActif}
          progression={progression}
          onRetour={() => setVue("parcours")}
        />
      )}
    </div>
  );
}