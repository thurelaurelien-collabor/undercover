import React from 'react';

const BG = "#0a0000";
const RED = "#dc2626";
const RED2 = "#991b1b";
const GOLD = "#d97706";
const GOLD2 = "#92400e";
const WORD_PAIRS = {
  Facile: [
    ["Crocodile","Alligator","Grand reptile africain et asiatique","Grand reptile américain au museau large"],
    ["Tortue","Iguane","Reptile à carapace","Grand lézard arboricole"],
    ["Lion","Tigre","Grand félin d'Afrique","Grand félin rayé d'Asie"],
    ["Éléphant","Rhinocéros","Pachyderme à trompe","Pachyderme à corne"],
    ["Girafe","Zèbre","Mammifère au long cou","Équidé africain rayé"],
    ["Dauphin","Requin","Cétacé joueur et intelligent","Poisson cartilagineux prédateur"],
    ["Baleine","Orque","Plus grand mammifère marin","Dauphin géant prédateur"],
    ["Serpent","Lézard","Reptile sans pattes","Reptile à quatre pattes"],
    ["Grenouille","Crapaud","Amphibien vert des mares","Amphibien terrestre verruceux"],
    ["Aigle","Faucon","Grand rapace majestueux","Rapace au vol précis et rapide"],
    ["Perroquet","Toucan","Oiseau tropical qui parle","Oiseau au grand bec coloré"],
    ["Pingouin","Manchot","Oiseau marin qui vole","Oiseau polaire qui ne vole pas"],
    ["Flamant rose","Héron","Oiseau rose aux longues pattes","Grand échassier pêcheur gris"],
    ["Hibou","Chouette","Rapace nocturne avec aigrettes","Rapace nocturne sans aigrettes"],
    ["Abeille","Guêpe","Insecte butineux qui fait du miel","Insecte social agressif jaune et noir"],
    ["Papillon","Libellule","Insecte aux ailes colorées","Insecte aux ailes transparentes"],
    ["Araignée","Scorpion","Arachnide fileuse","Arachnide à dard venimeux"],
    ["Fourmi","Termite","Insecte social noir","Insecte social blanchâtre"],
    ["Escargot","Limace","Gastéropode à coquille","Gastéropode sans coquille"],
    ["Poulpe","Calamar","Céphalopode à 8 bras","Céphalopode allongé à 10 bras"],
    ["Crabe","Homard","Crustacé à pinces latérales","Crustacé à grandes pinces avant"],
    ["Crevette","Langoustine","Petit crustacé rose","Crustacé allongé délicat"],
    ["Moule","Huître","Bivalve à coquille noire","Bivalve à coquille plate"],
    ["Hamster","Gerbille","Petit rongeur joufflu","Petit rongeur sauteur du désert"],
    ["Perruche","Canari","Perroquet nain coloré","Petit passereau chanteur jaune"],
    ["Autruche","Émeu","Ratite géant d'Afrique","Ratite géant d'Australie"],
    ["Lama","Alpaga","Camélidé andin grand","Camélidé andin laineux et petit"],
    ["Chameau","Dromadaire","Camélidé à deux bosses","Camélidé à une seule bosse"],
    ["Panthère","Guépard","Félin tacheté ou à robe noire","Félin le plus rapide du monde"],
    ["Jaguar","Léopard","Grand félin tacheté d'Amazonie","Grand félin tacheté d'Afrique"],
    ["Lynx","Ocelot","Félin des forêts nordiques","Félin moucheté d'Amérique centrale"],
    ["Vautour","Condor","Rapace charognard d'Europe","Rapace géant des Andes"],
    ["Pélican","Cormoran","Oiseau à poche gulaire","Oiseau plongeur côtier noir"],
    ["Mouette","Goéland","Petit oiseau marin blanc","Grand oiseau marin côtier"],
    ["Piranha","Barracuda","Poisson carnivore d'Amazonie","Poisson prédateur tropical"],
    ["Carpe","Brochet","Cyprinidé commun d'eau douce","Poisson prédateur d'eau douce"],
    ["Truite","Saumon","Salmonidé de rivière","Salmonidé migrateur"],
    ["Colombe","Pigeon","Oiseau blanc symbole de paix","Oiseau gris des villes"],
    ["Corbeau","Corneille","Grand passereau noir","Passereau noir plus petit"],
    ["Moineau","Mésange","Petit passereau brun commun","Petit passereau coloré agile"],
    ["Hirondelle","Martinet","Migrateur à queue fourchue","Migrateur au vol très rapide"],
    ["Kangourou","Wallaby","Grand marsupial australien","Petit marsupial australien"],
    ["Koala","Wombat","Marsupial arboricole mangeur d'eucalyptus","Marsupial fouisseur trapu"],
    ["Castor","Loutre","Rongeur bâtisseur de barrages","Mustélidé aquatique joueur"],
    ["Raton laveur","Blaireau","Petit mammifère masqué","Mustélidé trapu des forêts"],
    ["Hérisson","Porc-épic","Insectivore à piquants courts","Rongeur à longs piquants"],
    ["Furet","Belette","Mustélidé domestiqué","Mustélidé sauvage très fin"],
    ["Taupe","Musaraigne","Mammifère fouisseur aveugle","Petit mammifère insectivore"],
    ["Méduse","Anémone de mer","Cnidaire gélatineux flottant","Cnidaire fixé sur les rochers"],
    ["Raie","Torpille","Poisson plat cartilagineux","Raie électrique"],
    ["Murène","Congre","Poisson serpentiforme de récif","Anguille de mer"],
    ["Tatou","Pangolin","Mammifère blindé d'Amérique","Mammifère blindé d'Afrique et d'Asie"],
    ["Fennec","Renard des sables","Petit renard du Sahara aux grandes oreilles","Renard du désert"],
    ["Axolotl","Salamandre","Amphibien mexicain qui ne se métamorphose pas","Amphibien qui se métamorphose"],
    ["Ornithorynque","Échidné","Mammifère ovipare à bec de canard","Mammifère ovipare à piquants"],
    ["Capybara","Ragondin","Plus grand rongeur du monde","Rongeur aquatique invasif en Europe"],
    ["Flamant","Ibis","Échassier rose filtrant","Échassier blanc ou rouge courbe"],
    ["Cacatoès","Perroquet gris","Perroquet huppé australien","Perroquet gris africain très intelligent"],
    ["Gnou","Antilope","Bovidé migrateur d'Afrique","Bovidé élancé d'Afrique"],
    ["Okapi","Girafe","Bovidé rayé de la forêt congolaise","Bovidé au long cou de savane"],
    ["Tapir","Pécari","Mammifère à courte trompe d'Amérique","Suidé sauvage d'Amérique"],
    ["Ours polaire","Ours brun","Ours blanc des glaces arctiques","Ours des forêts tempérées"],
    ["Renard","Loup","Canidé roux et rusé","Grand canidé prédateur en meute"],
    ["Hyène","Lycaon","Carnivore charognard d'Afrique","Canidé sauvage peint d'Afrique"],
    ["Puma","Cougar","Grand félin d'Amérique du Sud","Grand félin d'Amérique du Nord"],
    ["Chimpanzé","Bonobo","Grand singe d'Afrique de l'Ouest","Grand singe plus pacifique d'Afrique centrale"],
    ["Cobra","Mamba","Serpent venimeux à capuchon","Serpent venimeux le plus rapide"],
    ["Python","Anaconda","Grand serpent constricteur d'Asie","Grand serpent constricteur d'Amazonie"],
    ["Caïman","Gavial","Crocodilien d'Amérique du Sud","Crocodilien d'Inde au museau très fin"],
    ["Varan","Iguane","Grand lézard prédateur","Grand lézard herbivore"],
    ["Gecko","Caméléon","Lézard aux ventouses qui marche au plafond","Lézard qui change de couleur"],
    ["Mante religieuse","Phasme","Insecte prédateur camouflé en feuille","Insecte camouflé en branche"],
    ["Scarabée","Coléoptère","Insecte à carapace dur sacré en Égypte","Insecte à carapace dure général"],
    ["Cygne","Oie","Grand oiseau blanc élégant","Grand palmipède migrateur bruyant"],
    ["Paon","Faisan","Gallinacé à queue multicolore","Gallinacé à plumage coloré"],
    ["Narval","Béluga","Cétacé à longue corne","Baleine blanche arctique"],
    ["Lamentin","Dugong","Grand mammifère marin herbivore des Caraïbes","Grand mammifère marin herbivore de l'Indo-Pacifique"],
    ["Phoque","Otarie","Pinnipède sans oreilles externes","Pinnipède avec petites oreilles externes"],
    ["Requin blanc","Requin-marteau","Grand prédateur marin redouté","Requin à tête aplatie en T"],
    ["Pieuvre","Nautile","Céphalopode intelligent à 8 bras","Céphalopode à coquille spiralée"],
    ["Étoile de mer","Oursin","Échinoderme en étoile","Échinoderme épineux"],
    ["Homard","Langouste","Crustacé à grandes pinces","Crustacé sans pinces aux longues antennes"],
    ["Bison","Buffle","Grand bovin sauvage d'Amérique","Grand bovin sauvage d'Afrique et d'Asie"],
    ["Chamois","Bouquetin","Capriné de montagne agile","Capriné de montagne aux grandes cornes"],
    ["Sanglier","Phacochère","Suidé sauvage d'Europe","Suidé sauvage d'Afrique à verrues"],
    ["Table","Bureau","Meuble à plateau pour manger","Meuble à plateau pour travailler"],
    ["Chaise","Tabouret","Siège avec dossier","Siège sans dossier"],
    ["Lit","Canapé","Meuble pour dormir","Meuble pour se reposer assis"],
    ["Lampe","Bougie","Source de lumière électrique","Source de lumière à flamme"],
    ["Armoire","Commode","Meuble de rangement vertical","Meuble de rangement à tiroirs"],
    ["Tapis","Moquette","Couverture de sol mobile","Revêtement de sol fixe"],
    ["Rideau","Store","Tissu suspendu aux fenêtres","Lame enroulable aux fenêtres"],
    ["Couette","Couverture","Garnissage gonflant pour dormir","Tissu chaud et plat"],
    ["Fourchette","Cuillère","Couvert à dents","Couvert creux"],
    ["Assiette","Bol","Récipient plat","Récipient creux"],
    ["Verre","Tasse","Récipient transparent","Récipient avec anse"],
    ["Casserole","Poêle","Récipient à hauts bords pour cuire","Récipient plat pour saisir"],
    ["Four","Micro-ondes","Cuisson à chaleur sèche","Cuisson par ondes électromagnétiques"],
    ["Réfrigérateur","Congélateur","Conservation à froid positif","Conservation à froid négatif"],
    ["Marteau","Tournevis","Outil pour enfoncer les clous","Outil pour visser"],
    ["Clé","Pince","Outil de serrage hexagonal","Outil de serrage à mâchoires"],
    ["Scie","Hache","Outil pour découper","Outil pour fendre"],
    ["Pinceau","Rouleau","Outil pour peindre en détail","Outil pour peindre en surface"],
    ["Réveil","Alarme","Horloge qui sonne le matin","Signal sonore programmé"],
    ["Agenda","Planning","Carnet de rendez-vous","Tableau de planification"],
    ["Imprimante","Scanner","Imprime sur papier","Numérise un document"],
    ["Casque","Oreillettes","Audio sur les oreilles grand format","Audio dans les oreilles petit format"],
    ["Batterie","Chargeur","Stocke l'énergie électrique","Recharge l'énergie électrique"],
    ["Shampoing","Après-shampoing","Nettoie les cheveux","Conditionne les cheveux après lavage"],
    ["Valise","Sac de voyage","Bagage rigide à roulettes","Bagage souple à porter"],
    ["Porte-monnaie","Portefeuille","Petit accessoire pour les pièces","Grand accessoire pour billets et cartes"],
    ["Brosse à dents","Peigne","Hygiène bucco-dentaire","Coiffage des cheveux"],
    ["Aspirateur","Balai","Aspire la poussière","Pousse la poussière"],
    ["Lessive","Adoucissant","Nettoie le linge","Adoucit le linge après lavage"],
    ["Parapluie","Imperméable","Protection contre la pluie portable","Vêtement imperméable"],
    ["Colle","Scotch","Adhésif liquide","Adhésif transparent en ruban"],
    ["Ciseaux","Cutter","Outil pour couper le papier","Lame rétractable pour couper"],
    ["T-shirt","Polo","Haut sans col","Haut avec col et boutons"],
    ["Jean","Pantalon","Pantalon en denim","Pantalon de tissu courant"],
    ["Veste","Blazer","Vêtement d'extérieur informel","Veste de costume"],
    ["Robe","Jupe","Vêtement féminin entier","Vêtement féminin bas"],
    ["Pull","Sweat","Tricot chaud en laine","Sweatshirt en coton"],
    ["Manteau","Trench","Grand vêtement d'hiver","Imperméable ceinturé"],
    ["Chemise","Chemisier","Haut boutonné masculin","Haut boutonné féminin"],
    ["Short","Bermuda","Pantalon très court","Pantalon mi-cuisse"],
    ["Chaussures","Baskets","Chaussures habillées","Chaussures de sport"],
    ["Sandales","Tongs","Chaussures ouvertes à lanières","Chaussures ouvertes à semelle fine"],
    ["Bottes","Bottines","Chaussures montantes longues","Chaussures montantes courtes"],
    ["Chapeau","Casquette","Couvre-chef à bord large","Couvre-chef à visière"],
    ["Écharpe","Foulard","Long accessoire chaud","Carré de tissu léger"],
    ["Lunettes","Lunettes de soleil","Correction de vue","Protection solaire"],
    ["Cravate","Nœud papillon","Accessoire vestimentaire noué long","Accessoire vestimentaire noué court"],
    ["Collant","Legging","Bas fin couvrant les jambes","Pantalon moulant en lycra"],
    ["Pyjama","Nuisette","Tenue pour dormir unisexe","Tenue pour dormir féminine"],
    ["Maillot de bain","Bikini","Tenue de plage une pièce","Tenue de plage deux pièces"],
    ["Gilet","Cardigan","Tricot sans manches","Tricot avec manches et boutonnage"],
    ["Gants","Moufles","Protège chaque doigt séparément","Protège tous les doigts ensemble"],
    ["Bonnet","Béret","Chapeau tricoté hivernal","Chapeau plat basque"],
    ["Ceinture","Bretelles","Accessoire à la taille","Accessoire aux épaules"],
    ["Mocassins","Derby","Chaussure basse sans lacet","Chaussure basse à lacets classique"],
    ["Ballerines","Babies","Chaussure plate ronde","Chaussure plate avec bride"],
    ["Voiture","Camion","Véhicule particulier","Véhicule de transport de marchandises"],
    ["Vélo","Trottinette","Deux-roues à pédales","Deux-roues à pied"],
    ["Bus","Tramway","Transport en commun routier","Transport en commun sur rails en ville"],
    ["Train","Métro","Ferroviaire longue distance","Ferroviaire souterrain urbain"],
    ["Avion","Hélicoptère","Ailes fixes","Voilure tournante"],
    ["Bateau","Ferry","Embarcation générale","Transport maritime de passagers"],
    ["Moto","Scooter","Deux-roues puissant","Deux-roues à plancher"],
    ["Skateboard","Rollers","Planche à roulettes","Patins à roulettes"],
    ["Taxi","Uber","VTC hélé dans la rue","VTC commandé via une application"],
    ["Kayak","Canoë","Embarcation fermée à pagaie double","Embarcation ouverte à pagaie simple"],
    ["Vélo électrique","Trottinette électrique","Deux-roues électrique à pédales","Deux-roues électrique à pied"],
    ["SUV","Berline","Voiture haute et spacieuse","Voiture basse et classique"],
    ["Camping-car","Caravane","Véhicule motorisé habitable","Remorque habitable"],
    ["Montgolfière","Dirigeable","Ballon à air chaud sans moteur","Ballon à air dirigeable avec moteur"],
    ["Parachute","Deltaplane","Descente contrôlée en chute","Vol libre planeur"],
    ["Voilier","Catamaran","Bateau à voile à une coque","Bateau à voile à deux coques"],
    ["Funiculaire","Téléphérique","Rail en pente tiré par câble","Cabine suspendue à un câble"],
    ["Soleil","Lune","Étoile de notre système solaire","Satellite naturel de la Terre"],
    ["Nuage","Brouillard","Condensation en altitude","Condensation au niveau du sol"],
    ["Pluie","Neige","Précipitation liquide","Précipitation solide"],
    ["Montagne","Colline","Relief élevé et escarpé","Relief doux et arrondi"],
    ["Forêt","Jungle","Bois tempéré","Végétation tropicale dense"],
    ["Plage","Côte","Rive sablonneuse","Bord de mer rocheux"],
    ["Rivière","Fleuve","Cours d'eau affluent","Cours d'eau qui se jette à la mer"],
    ["Lac","Étang","Étendue d'eau naturelle profonde","Étendue d'eau naturelle peu profonde"],
    ["Désert","Savane","Milieu aride sans végétation","Milieu tropical herbeux"],
    ["Volcan","Geyser","Bouche de lave en éruption","Source d'eau chaude jaillissante"],
    ["Orage","Grêle","Tempête électrique avec tonnerre","Précipitations de billes de glace"],
    ["Rose","Tulipe","Fleur à épines","Fleur à bulbe"],
    ["Tournesol","Marguerite","Grande fleur jaune qui suit le soleil","Petite fleur blanche des prairies"],
    ["Chêne","Hêtre","Arbre à glands","Arbre à faînes"],
    ["Cactus","Bambou","Plante épineuse du désert","Plante géante des zones tropicales"],
    ["Sapin","Épicéa","Résineux de Noël aux aiguilles plates","Résineux aux aiguilles piquantes"],
    ["Platane","Tilleul","Arbre à écorce qui se détache","Arbre à fleurs odorantes"],
    ["Orchidée","Iris","Fleur exotique à entretien délicat","Fleur violette des jardins"],
    ["Dune","Oasis","Colline de sable dans le désert","Point d'eau et de verdure dans le désert"],
    ["Canyon","Gorge","Vallée profonde creusée par un fleuve","Vallée étroite entre deux parois"],
    ["Prairie","Champ","Terrain herbeux naturel","Terrain cultivé"],
    ["Glacier","Iceberg","Masse de glace sur un continent","Bloc de glace flottant en mer"],
    ["Arc-en-ciel","Aurore boréale","Phénomène coloré après la pluie","Phénomène lumineux des pôles"],
    ["Football","Rugby","Sport balle ronde en équipe","Sport balle ovale en équipe"],
    ["Tennis","Badminton","Sport raquette et balle","Sport raquette et volant"],
    ["Basketball","Handball","Ballon dans panier en hauteur","Ballon dans but à la main"],
    ["Natation","Plongée","Nage de surface sportive","Sport sous-marin avec bouteille"],
    ["Ski","Snowboard","Glisse sur deux planches","Glisse sur une seule planche"],
    ["Boxe","Karaté","Combat avec gants uniquement","Combat de pieds-poings japonais"],
    ["Judo","Lutte","Combat de projection japonais","Combat de corps à corps au sol"],
    ["Golf","Pétanque","Balle dans un trou au sol","Boules lancées vers un cochonnet"],
    ["Volleyball","Beach-volley","Volleyball en salle à 6","Volleyball sur sable à 2"],
    ["Ping-pong","Tennis de table","Jeu de table de loisir","Sport olympique officiel"],
    ["Escalade","Via ferrata","Grimper sur paroi naturelle","Grimper sur paroi équipée de barreaux"],
    ["Surf","Kitesurf","Glisse sur les vagues","Glisse avec une aile tractrice"],
    ["Patinage artistique","Patinage de vitesse","Patinage avec figures et musique","Patinage en course"],
    ["Cyclisme","Triathlon","Sport de vélo pur","Natation vélo et course enchaînés"],
    ["Padel","Squash","Tennis dans boîte vitrée en plein air","Tennis dans boîte fermée"],
    ["Yoga","Pilates","Discipline corps-esprit indienne","Gym douce axée gainage"],
    ["CrossFit","HIIT","Entraînement fonctionnel en groupe","Intervalles de haute intensité"],
    ["Krav-maga","Systema","Self-défense israélien militaire","Self-défense russe militaire"],
    ["Saut en longueur","Triple saut","Saut vers l'avant depuis une planche","Saut en trois foulées"],
    ["Lancer du marteau","Lancer du disque","Lancer rotatif avec manche en acier","Lancer rotatif d'un disque plat"],
    ["Médecin","Chirurgien","Praticien qui consulte","Praticien qui opère"],
    ["Avocat","Notaire","Juriste qui plaide","Juriste qui authentifie les actes"],
    ["Policier","Gendarme","Forces de l'ordre en ville","Forces de l'ordre en zone rurale"],
    ["Cuisinier","Chef","Professionnel en cuisine","Responsable de brigade en cuisine"],
    ["Journaliste","Reporter","Rédacteur de presse","Correspondant de terrain"],
    ["Plombier","Électricien","Spécialiste de la plomberie","Spécialiste des installations électriques"],
    ["Maçon","Charpentier","Construit en pierre et béton","Construit en bois"],
    ["Jardinier","Paysagiste","Entretient un jardin","Conçoit et aménage des espaces verts"],
    ["Agriculteur","Éleveur","Cultive les champs","Élève des animaux"],
    ["Boucher","Charcutier","Découpe et vend la viande","Prépare les charcuteries"],
    ["Architecte","Urbaniste","Conçoit des bâtiments","Conçoit des villes et quartiers"],
    ["Pompier","Secouriste","Lutte contre les incendies","Prodigue les premiers secours"],
    ["Dentiste","Orthodontiste","Soins des dents en général","Correction de la mâchoire et des dents"],
    ["Psychologue","Psychiatre","Thérapeute non médecin","Médecin spécialiste de la santé mentale"],
    ["Professeur","Formateur","Enseignant de l'Éducation nationale","Formateur professionnel en entreprise"],
    ["Vétérinaire","Éleveur","Soigne les animaux","Élève les animaux pour la production"],
    ["Pâtissier","Confiseur","Crée des gâteaux et tartes","Crée des bonbons et confiseries"],
    ["Coiffeur","Barbier","Coupe et coiffe les cheveux","Taille barbes et cheveux masculins"],
    ["Réalisateur","Metteur en scène","Dirige un film","Dirige un spectacle vivant"],
    ["DJ","Beatmaker","Mixe des morceaux en live","Crée des instrumentaux en studio"],
    ["École","Université","Enseignement primaire et secondaire","Enseignement supérieur"],
    ["Hôpital","Clinique","Établissement médical public","Établissement médical privé"],
    ["Cinéma","Théâtre","Salle de projection de films","Salle de spectacle vivant"],
    ["Restaurant","Café","Lieu pour déjeuner ou dîner","Lieu pour boire et grignoter"],
    ["Musée","Galerie","Espace d'exposition patrimonial","Espace d'exposition artistique contemporaine"],
    ["Bibliothèque","Médiathèque","Espace de livres uniquement","Espace de livres et médias numériques"],
    ["Parc","Jardin","Espace vert public grand","Espace vert orné plus petit"],
    ["Aéroport","Gare","Terminal pour avions","Terminal pour trains"],
    ["Pharmacie","Parapharmacie","Vente de médicaments sur ordonnance","Vente de produits santé sans ordonnance"],
    ["Boulangerie","Pâtisserie","Vente de pains et viennoiseries","Vente de gâteaux et desserts"],
    ["Stade","Gymnase","Salle de sport en plein air","Salle de sport couverte"],
    ["Piscine","Patinoire","Bassin pour nager","Surface glacée pour patiner"],
    ["Zoo","Aquarium","Animaux terrestres en captivité","Animaux aquatiques en captivité"],
    ["Mosquée","Synagogue","Lieu de culte islamique","Lieu de culte juif"],
    ["Temple","Pagode","Lieu de culte asiatique","Tour bouddhiste à toits superposés"],
    ["Château","Manoir","Résidence fortifiée historique","Grande maison de campagne historique"],
    ["Supermarché","Épicerie","Grande surface alimentaire","Petite surface alimentaire de quartier"],
    ["Hôtel","Auberge","Hébergement commercial standard","Hébergement traditionnel plus rustique"],
    ["Rouge","Bordeaux","Couleur primaire vive","Rouge sombre tirant sur le violet"],
    ["Bleu","Marine","Couleur du ciel","Bleu très foncé"],
    ["Vert","Olive","Couleur de la végétation","Vert tirant sur le jaune-brun"],
    ["Jaune","Ocre","Couleur du soleil","Jaune terreux et naturel"],
    ["Violet","Lilas","Bleu-rouge foncé","Violet très clair"],
    ["Turquoise","Cyan","Bleu-vert vif","Bleu électrique"],
    ["Marron","Chocolat","Brun standard","Brun très foncé"],
    ["Rose","Magenta","Rose pâle","Rose vif tirant sur le violet"],
    ["Carré","Rectangle","Quadrilatère à quatre côtés égaux","Quadrilatère aux côtés différents"],
    ["Cercle","Ellipse","Courbe parfaitement ronde","Courbe ovale"],
    ["Triangle","Trapèze","Polygone à trois côtés","Quadrilatère à deux côtés parallèles"],
    ["Cube","Pyramide","Solide à 6 faces carrées","Solide à base et faces triangulaires"],
    ["Sphère","Cylindre","Solide parfaitement rond","Solide circulaire avec deux faces"],
    ["Roi","Reine","Souverain masculin","Souveraine féminine"],
    ["Prince","Princesse","Fils du roi","Fille du roi"],
    ["Chevalier","Écuyer","Guerrier noble à cheval","Assistant d'un chevalier"],
    ["Sorcier","Sorcière","Magicien masculin","Magicienne féminine"],
    ["Dragon","Griffon","Créature mythique crachant du feu","Créature mi-aigle mi-lion"],
    ["Nuit","Jour","Période d'obscurité","Période de lumière"],
    ["Froid","Chaud","Basse température","Haute température"],
    ["Grand","Petit","Grande taille","Petite taille"],
    ["Rapide","Lent","Vitesse élevée","Vitesse basse"],
    ["Fort","Faible","Grande force","Manque de force"],
    ["Propre","Sale","Sans saleté","Avec de la saleté"],
    ["Neuf","Vieux","Récent et non utilisé","Ancien et usé"],
    ["Ouvert","Fermé","Accessible","Inaccessible"],
    ["Plein","Vide","Rempli","Sans contenu"],
    ["Oncle","Tante","Frère du père ou de la mère","Sœur du père ou de la mère"],
    ["Cousin","Cousine","Fils de l'oncle ou de la tante","Fille de l'oncle ou de la tante"],
    ["Parrain","Marraine","Homme qui accompagne au baptême","Femme qui accompagne au baptême"],
    ["Ami","Camarade","Lien affectif fort","Lien de proximité plus léger"],
    ["Noël","Pâques","Fête du 25 décembre","Fête de la résurrection au printemps"],
    ["Halloween","Carnaval","Fête des déguisements effrayants","Fête des déguisements colorés"],
    ["Mariage","Fiançailles","Union officielle","Promesse de mariage"],
    ["Anniversaire","Fête","Commémoration d'une naissance","Célébration générale"],
    ["Bras","Jambe","Membre supérieur","Membre inférieur"],
    ["Main","Pied","Extrémité du bras","Extrémité de la jambe"],
    ["Tête","Cou","Partie supérieure du corps","Partie qui relie tête et corps"],
    ["Œil","Oreille","Organe de la vue","Organe de l'ouïe"],
    ["Cœur","Poumon","Pompe le sang","Oxygène le sang"],
    ["Crayon","Stylo","Outil à mine graphite","Outil à encre"],
    ["Cahier","Classeur","Reliure collée simple","Reliure à anneaux"],
    ["Feutre","Marqueur","Feutre fin de coloriage","Marqueur permanent"],
    ["Monopoly","Cluedo","Jeu d'achat immobilier","Jeu d'enquête policière"],
    ["Échecs","Dames","Jeu d'abstraction avec 32 pièces","Jeu d'abstraction avec des pions plats"],
    ["Jeu vidéo","Jeu de société","Loisir sur écran","Loisir autour d'une table"],
    ["Maison","Appartement","Habitation individuelle","Habitation dans un immeuble"],
    ["Lettre","Carte postale","Courrier écrit dans une enveloppe","Courrier illustré sans enveloppe"],
    ["Email","SMS","Message via internet","Message via réseau téléphonique"],
    ["Livre","Bande dessinée","Texte seul ou illustré","Images et bulles narratives"],
    ["Lundi","Mardi","Premier jour ouvré","Deuxième jour ouvré"],
    ["Printemps","Été","Saison des fleurs","Saison chaude"],
    ["Automne","Hiver","Saison des feuilles mortes","Saison froide"],
    ["Matin","Soir","Début de la journée","Fin de la journée"]
  ],
  Moyen: [
    ["Instagram","TikTok","Réseau social photo et reels","Réseau de vidéos courtes"],
    ["Twitter","LinkedIn","Microblogging social","Réseau professionnel"],
    ["Facebook","Snapchat","Réseau des adultes","Réseau éphémère des jeunes"],
    ["YouTube","Twitch","Vidéos enregistrées","Streaming en direct"],
    ["Netflix","Disney+","Streaming généraliste","Streaming famille et franchises"],
    ["Spotify","Deezer","Streaming musical suédois","Streaming musical français"],
    ["WhatsApp","Telegram","Messagerie Meta","Messagerie cryptée indépendante"],
    ["iPhone","Android","Smartphone Apple","Smartphone Google"],
    ["Podcast","Webinar","Émission audio enregistrée","Conférence en ligne interactive"],
    ["Blog","Vlog","Journal écrit en ligne","Journal vidéo en ligne"],
    ["GIF","Mème","Image animée en boucle","Image humoristique détournée"],
    ["Story","Reels","Contenu éphémère 24h","Vidéo courte montée"],
    ["Influenceur","Créateur de contenu","Personnalité payée par les marques","Producteur de contenu indépendant"],
    ["Bitcoin","Ethereum","Crypto pionnière sans smart contracts","Crypto avec smart contracts"],
    ["ChatGPT","Gemini","IA conversationnelle d'OpenAI","IA conversationnelle de Google"],
    ["Reddit","Discord","Forum de discussion communautaire","Serveur de discussion temps réel"],
    ["Zoom","Teams","Visioconférence indépendante","Visioconférence Microsoft"],
    ["Pinterest","Tumblr","Réseau de partage d'images","Blog visuel alternatif"],
    ["Photoshop","Lightroom","Retouche et création d'images","Traitement de photos en masse"],
    ["WordPress","Wix","Création de site avec code possible","Création de site sans code"],
    ["Stripe","PayPal","Paiement en ligne pour développeurs","Paiement en ligne grand public"],
    ["VPN","Pare-feu","Masque ton adresse IP","Bloque les connexions malveillantes"],
    ["Wi-Fi","Bluetooth","Connexion internet sans fil","Connexion entre appareils à courte portée"],
    ["Freemium","Premium","Accès de base gratuit","Accès complet payant"],
    ["NFT","Token","Jeton numérique unique non fongible","Jeton numérique fongible"],
    ["Metaverse","Web3","Monde virtuel immersif","Internet décentralisé sur blockchain"],
    ["Midjourney","DALL-E","IA générative d'images de Midjourney","IA générative d'images d'OpenAI"],
    ["Slack","Notion","Messagerie d'équipe","Outil de notes et gestion de projet"],
    ["Trello","Asana","Gestion de projet en cartes Kanban","Gestion de projet avec tâches et deadlines"],
    ["Phishing","Ransomware","Faux mail pour voler vos données","Logiciel qui chiffre vos données contre rançon"],
    ["Malware","Spyware","Logiciel malveillant général","Logiciel qui espionne votre activité"],
    ["Cloud","Serveur","Stockage distant en ligne","Machine physique qui héberge les données"],
    ["Bug","Erreur","Défaut dans le code","Valeur incorrecte dans le programme"],
    ["Streaming","Téléchargement","Lecture en direct sans stocker","Copie locale du fichier"],
    ["Notification","Alerte","Message passif d'une application","Signal urgent d'un système"],
    ["Hashtag","Mention","Mot-clé qui catégorise un post","Référence directe à un compte"],
    ["Viral","Tendance","Contenu qui se répand massivement","Sujet populaire du moment"],
    ["Mème","GIF","Image humoristique détournée","Image animée en boucle"],
    ["Selfie","Portrait","Photo de soi avec son téléphone","Photo d'une personne par quelqu'un d'autre"],
    ["Live","Direct","Diffusion en temps réel","Émission non enregistrée"],
    ["E-sport","Gaming","Jeu vidéo en compétition professionnelle","Jeu vidéo en loisir"],
    ["Streamer","Youtubeur","Diffuse en direct sur Twitch","Publie des vidéos sur YouTube"],
    ["Emoji","Sticker","Symbole universel du clavier","Image décorative dans une conversation"],
    ["Cryptomonnaie","Monnaie fiduciaire","Monnaie numérique décentralisée","Monnaie physique garantie par un État"],
    ["The Handmaid's Tale","1984","Femmes réduites à l'esclavage","Surveillance totale par Big Brother"],
    ["The Talented Mr. Ripley","Catch Me If You Can","Imposteur qui vole une identité","Arnaqueur que le FBI traque"],
    ["Amazon","AliExpress","Géant américain de la livraison en 24h","Géant chinois de la livraison en 3 semaines"],
    ["Amazon","eBay","Marketplace avec ses propres stocks","Marketplace entre particuliers et pros"],
    ["Uber","Lyft","VTC américain présent dans le monde","VTC américain surtout aux États-Unis"],
    ["Airbnb","Booking","Louer chez l'habitant","Réserver un hôtel ou appartement professionnel"],
    ["Spotify","Apple Music","Streaming suédois avec algorithme","Streaming d'Apple avec curation humaine"],
    ["Nike","Adidas","Swoosh américain","Trois bandes allemandes"],
    ["Apple","Samsung","Téléphone fermé et premium","Téléphone Android polyvalent"],
    ["Google","Microsoft","Moteur de recherche et Android","Windows et Office"],
    ["McDonald's","Burger King","Big Mac et Filet-O-Fish","Whopper et Steakhouse"],
    ["Starbucks","Costa Coffee","Café américain avec prénom sur le gobelet","Café britannique plus discret"],
    ["Zara","H&M","Fast fashion espagnole","Fast fashion suédoise"],
    ["Shein","Primark","Ultra fast fashion chinoise en ligne","Fast fashion irlandaise en boutique"],
    ["IKEA","Maisons du Monde","Meubles suédois à monter soi-même","Déco française tendance"],
    ["Décathlon","Go Sport","Sport pas cher avec ses propres marques","Sport multimarques"],
    ["Lidl","Aldi","Hard discount allemand avec le milieu de rayon","Hard discount allemand plus minimaliste"],
    ["Carrefour","Leclerc","Hypermarché français international","Hypermarché français coopératif"],
    ["Free","SFR","Opérateur qui a cassé les prix en 2012","Opérateur historique racheté par Altice"],
    ["Orange","Bouygues","Ex France Télécom","Opérateur du groupe de BTP"],
    ["LVMH","Kering","Louis Vuitton, Dior, Moët Chandon","Gucci, Balenciaga, Saint Laurent"],
    ["Renault","Peugeot","Alliance avec Nissan","Groupe Stellantis"],
    ["Tesla","Rivian","Pionnier de la voiture électrique","Pickup électrique américain"],
    ["Airbus","Boeing","Avionneur européen","Avionneur américain"],
    ["Ryanair","easyJet","Low cost irlandais très strict","Low cost britannique"],
    ["Deliveroo","Uber Eats","Livraison de repas britannique","Livraison de repas d'Uber"],
    ["Blablacar","Flixbus","Covoiturage longue distance","Bus longue distance pas cher"],
    ["Leboncoin","Vinted","Petites annonces généralistes","Vente de vêtements de seconde main"],
    ["Boulanger","Darty","High-tech avec le sourire","High-tech avec le contrat de confiance"],
    ["Leroy Merlin","Castorama","Bricolage vert","Bricolage bleu"],
    ["Sephora","Nocibé","Beauté premium LVMH","Beauté premium indépendant"],
    ["PlayStation","Xbox","Console Sony avec exclusivités","Console Microsoft avec Game Pass"],
    ["Nintendo","Sega","Mario, Zelda, Pokémon","Sonic, Mega Drive, Saturn"],
    ["Fortnite","PUBG","Battle royale coloré et gratuit","Battle royale réaliste et payant"],
    ["League of Legends","Dota 2","MOBA le plus joué au monde","MOBA le plus complexe"],
    ["Minecraft","Roblox","Bac à sable de construction pour tous","Plateforme de jeux créés par des joueurs"],
    ["GTA","Red Dead Redemption","Monde ouvert criminel en ville moderne","Monde ouvert criminel dans le Far West"],
    ["Tinder","Bumble","App où les deux swipent","App où la femme écrit en premier"],
    ["Duolingo","Babbel","Apprendre une langue avec un hibou vert","Apprendre une langue avec des cours structurés"],
    ["Google Maps","Waze","GPS de Google avec tout","GPS communautaire avec les bouchons en temps réel"],
    ["Doctolib","Qare","Prendre rendez-vous chez le médecin","Téléconsultation médicale à domicile"],
    ["Nespresso","Senseo","Capsules de café premium","Dosettes de café accessibles"],
    ["Thermomix","Cookeo","Robot cuiseur haut de gamme","Robot cuiseur grand public"],
    ["Serge Gainsbourg","Michel Polnareff","Provocateur génial de la chanson française","Pop rock français lunettes et exil"],
    ["Guerre d'Irak","Guerre d'Afghanistan","Invasion américaine de 2003 contre Saddam Hussein","Invasion américaine de 2001 contre les Talibans"],
    ["Guerre israélo-palestinienne","Conflit du Cachemire","Territoire disputé entre Israël et Palestine","Territoire disputé entre Inde et Pakistan"],
    ["Guerre en Ukraine","Guerre en Syrie","Invasion russe de 2022","Guerre civile depuis 2011"],
    ["Guerre froide","Course aux armements","Rivalité USA-URSS sans affrontement direct","Accumulation de missiles nucléaires"],
    ["Guerre du Vietnam","Guerre de Corée","USA contre communisme en Asie du Sud-Est","USA contre communisme en Asie du Nord-Est"],
    ["Génocide rwandais","Génocide arménien","800 000 morts en 100 jours en 1994","Massacre des Arméniens par l'Empire ottoman"],
    ["Première Guerre mondiale","Deuxième Guerre mondiale","La Grande Guerre 1914-1918","Le conflit mondial 1939-1945"],
    ["Hiroshima","Nagasaki","Première bombe atomique le 6 août 1945","Deuxième bombe atomique le 9 août 1945"],
    ["Pearl Harbor","11 septembre","Attaque japonaise qui fait entrer les USA en guerre","Attentats qui lancent la guerre contre le terrorisme"],
    ["Bataille de Stalingrad","Débarquement de Normandie","Tournant de la guerre à l'Est","Tournant de la guerre à l'Ouest"],
    ["Guerre des Malouines","Guerre de Bosnie","Argentine vs Royaume-Uni en 1982","Guerre ethnique dans l'ex-Yougoslavie"],
    ["Printemps arabe","Révolution des œillets","Soulèvements populaires au Moyen-Orient en 2011","Révolution démocratique au Portugal en 1974"],
    ["Crise de Cuba","Crise des missiles","Bras de fer nucléaire USA-URSS en 1962","Tension maximale pendant la guerre froide"],
    ["Extrême droite","Extrême gauche","Nationalisme, tradition, autorité","Révolution, égalité radicale, anticapitalisme"],
    ["Libéralisme","Socialisme","Liberté individuelle et marché libre","Égalité collective et intervention de l'État"],
    ["Communisme","Capitalisme","Propriété collective des moyens de production","Propriété privée et recherche du profit"],
    ["Anarchisme","Libertarisme","Abolition de tout État","État minimal, liberté maximale"],
    ["Nationalisme","Internationalisme","La nation avant tout","Les frontières n'ont pas d'importance"],
    ["Populisme","Élitisme","Le peuple contre les élites","Les meilleurs doivent gouverner"],
    ["Laïcité","Théocratie","Séparation de l'Église et de l'État","Dieu gouverne à travers ses représentants"],
    ["Fascisme","Antifascisme","État totalitaire et nationalisme extrême","Mouvement contre le fascisme"],
    ["Souverainisme","Fédéralisme européen","Reprendre le contrôle à Bruxelles","Plus d'intégration européenne"],
    ["Protectionnisme","Libre-échange","Taxes pour protéger l'économie nationale","Commerce sans barrières entre pays"],
    ["Écologie politique","Productivisme","La planète avant la croissance","La croissance économique avant tout"],
    ["Trump","Biden","Républicain populiste et businessman","Démocrate modéré et ancien vice-président"],
    ["Macron","Le Pen","Centriste pro-européen","Nationaliste souverainiste"],
    ["Poutine","Zelensky","Président russe au pouvoir depuis 2000","Président ukrainien ex-comédien"],
    ["Obama","Bush","Premier président noir des USA","Président qui a lancé la guerre en Irak"],
    ["Churchill","De Gaulle","Premier ministre britannique pendant la WW2","Général français de la Résistance"],
    ["Hitler","Mussolini","Dictateur nazi allemand","Dictateur fasciste italien"],
    ["Staline","Mao","Dictateur soviétique","Dictateur communiste chinois"],
    ["Castro","Che Guevara","Révolutionnaire cubain qui a tenu 50 ans","Révolutionnaire argentin mort en Bolivie"],
    ["Gandhi","Mandela","Indépendance de l'Inde par la non-violence","Fin de l'apartheid en Afrique du Sud"],
    ["Lénine","Trotski","Père de la révolution bolchévique","Révolutionnaire exilé par Staline"],
    ["Xi Jinping","Kim Jong-un","Président à vie de la Chine","Dictateur héréditaire de Corée du Nord"],
    ["ONU","OTAN","Organisation pour la paix mondiale","Alliance militaire occidentale"],
    ["Brexit","Référendum d'indépendance écossais","Sortie du Royaume-Uni de l'Union européenne","Vote pour l'indépendance de l'Écosse"],
    ["Mouvement MeToo","Black Lives Matter","Libération de la parole sur les violences sexuelles","Mouvement contre le racisme policier"],
    ["COP21","Accord de Kyoto","Accord de Paris sur le climat en 2015","Premier accord climatique international en 1997"],
    ["Patriot Act","RGPD","Surveillance de masse après le 11 septembre","Protection des données personnelles en Europe"],
    ["Impeachment","Motion de censure","Destitution d'un président américain","Renversement d'un gouvernement en France"],
    ["G7","G20","Club des 7 pays les plus riches","Club des 20 plus grandes économies"],
    ["Darknet","Deep web","Partie cachée et illégale d'internet","Partie non indexée d'internet"],
    ["Breaking Bad","Narcos","Chimiste qui fabrique de la drogue aux USA","Série sur le cartel de Medellín"],
    ["Breaking Bad","Ozark","Chimiste devenu dealer dans le Nouveau-Mexique","Comptable devenu blanchisseur dans le Missouri"],
    ["Ozark","Money Heist","Blanchiment d'argent sous pression familiale","Braquage de la Banque d'Espagne par un génie"],
    ["Narcos","El Chapo","Série sur Pablo Escobar","Série sur Joaquín Guzmán"],
    ["The Wire","The Shield","Policiers vs dealers à Baltimore","Flic corrompu à Los Angeles"],
    ["Scarface","The Godfather","Gangster cubain qui monte trop haut","Saga d'une famille mafieuse italienne"],
    ["Goodfellas","The Sopranos","Ascension d'un gangster new-yorkais","Mafieux du New Jersey qui voit un psy"],
    ["Power","Snowfall","Dealer new-yorkais entre deux vies","Histoire du crack à Los Angeles années 80"],
    ["Prison Break","Escape at Dannemora","Frère tatoue le plan d'évasion sur son corps","Vraie évasion de prison américaine en 2015"],
    ["Orange is the New Black","Wentworth","Prison pour femmes version américaine","Prison pour femmes version australienne"],
    ["Shutter Island","The Sixth Sense","Enquêteur qui découvre la vérité sur lui-même","Enfant qui voit des morts"],
    ["Shutter Island","Black Swan","On ne sait plus ce qui est réel","Danseuse qui perd la tête"],
    ["Inception","Interstellar","On entre dans les rêves","On voyage dans les trous noirs"],
    ["Inception","The Matrix","La réalité est une illusion fabriquée","L'humanité vit dans une simulation informatique"],
    ["Fight Club","American Psycho","Double personnalité et règles de combat clandestin","Cadre de Wall Street qui tue en secret"],
    ["Gone Girl","The Girl on the Train","Femme disparue et mari suspect","Femme qui observe et s'implique dans un meurtre"],
    ["Memento","Oldboy","Héros qui perd la mémoire à court terme","Homme séquestré 15 ans qui cherche pourquoi"],
    ["Se7en","Silence of the Lambs","Tueur et les 7 péchés capitaux","Enquêtrice face à Hannibal Lecter"],
    ["Parasite","Shoplifters","Famille pauvre qui infiltre une famille riche","Famille de voleurs qui s'entraident"],
    ["Joker","Taxi Driver","Homme seul qui bascule dans la folie","Chauffeur qui veut nettoyer la ville"],
    ["No Country for Old Men","There Will Be Blood","Tueur implacable dans le Texas","Magnat du pétrole sans pitié"],
    ["A Beautiful Mind","The Truman Show","Mathématicien qui voit ce qui n'existe pas","Homme dont la vie entière est un show TV"],
    ["Mulholland Drive","Lost Highway","Rêve ou réalité à Hollywood","Identité qui bascule sur la route"],
    ["Avengers","Justice League","Les héros Marvel réunis","Les héros DC réunis"],
    ["Spider-Man","Batman","Ado mordu par une araignée","Milliardaire déguisé la nuit"],
    ["The Boys","Invincible","Super-héros corrompus et violents","Ado qui découvre ses pouvoirs"],
    ["Watchmen","V for Vendetta","Super-héros dans une dystopie","Révolutionnaire masqué contre un régime"],
    ["Deadpool","Kick-Ass","Super-héros qui brise le 4e mur","Lycéen qui se prend pour un super-héros"],
    ["The Walking Dead","The Last of Us","Survivre dans un monde de zombies","Survivre dans un monde post-apocalyptique"],
    ["Stranger Things","Dark","Enfants face à des forces surnaturelles","Voyage dans le temps et dimensions parallèles"],
    ["Black Mirror","Twilight Zone","Technologie qui dérape dans le futur proche","Épisodes de l'étrange et du surnaturel"],
    ["Hunger Games","Divergente","Ados qui combattent dans une dystopie","Société divisée en factions avec un choix"],
    ["Squid Game","Alice in Borderland","Jeux mortels coréens pour de l'argent","Jeux mortels dans un Tokyo parallèle"],
    ["Lost","The 100","Survivants sur une île mystérieuse","Survivants sur une Terre dévastée"],
    ["I Am Legend","The Road","Dernier survivant dans une ville déserte","Père et fils dans un monde mort"],
    ["Mad Max","Book of Eli","Survivre dans un désert post-apocalyptique","Protéger le dernier livre sacré"],
    ["Mindhunter","Zodiac","FBI qui profile les tueurs en série","Journaliste sur la piste du Zodiac"],
    ["True Detective","Sharp Objects","Enquête sombre dans le Sud américain","Journaliste qui enquête dans sa ville natale"],
    ["Dexter","You","Tueur en série qui se croit justicier","Libraire obsessionnel et meurtrier"],
    ["Seven","Prisoners","Tueur en série méthodique","Père qui cherche sa fille disparue"],
    ["Rear Window","The Conversation","Homme qui voit un meurtre par sa fenêtre","Espion qui se retrouve espionné"],
    ["Dunkirk","Saving Private Ryan","Évacuation de soldats alliés en 1940","Sauver un soldat américain en 1944"],
    ["Band of Brothers","The Pacific","Soldats américains en Europe WW2","Soldats américains dans le Pacifique WW2"],
    ["Chernobyl","Oppenheimer","Catastrophe nucléaire soviétique en 1986","Création de la bombe atomique en 1945"],
    ["The Crown","Spencer","La vie de la reine Elizabeth II","La vie de la princesse Diana"],
    ["Peaky Blinders","Boardwalk Empire","Gang de Birmingham dans les années 20","Mafieux d'Atlantic City pendant la Prohibition"],
    ["Django Unchained","12 Years a Slave","Esclave qui se venge dans le Far West","Homme libre vendu comme esclave"],
    ["Schindler's List","The Pianist","Allemand qui sauve des Juifs","Pianiste polonais qui survit à la Shoah"],
    ["Gladiator","Ben-Hur","Guerrier réduit en esclave à Rome","Juif réduit en esclave dans la Rome antique"],
    ["Avengers","Justice League","Les héros Marvel réunis","Les héros DC réunis"],
    ["Black Mirror","Twilight Zone","Technologie qui dérape dans le futur proche","Épisodes de l'étrange et du surnaturel"],
    ["Lomepal","Lujipeka","Rap introspectif et poétique parisien","Rap mélancolique et littéraire lyonnais"],
    ["Jul","Alonso","Roi du rap marseillais prolifique","Rappeur marseillais de la même scène"],
    ["PNL","Nekfeu","Duo mystérieux du 19e, trap atmosphérique","Rap conscient et technique parisien"],
    ["Damso","Hamza","Rap sombre et intime belge","R&B rap cool et stylé belge"],
    ["SCH","Soso Maness","Rap cinématographique marseillais","Rap solaire et festif marseillais"],
    ["Ninho","Naps","Rap mélodieux de Versailles","Rap ensoleillé de Marseille"],
    ["Orelsan","Stromae","Rap français engagé et décalé de Caen","Pop électro engagée belge"],
    ["Bigflo & Oli","Vald","Duo de frères rap pop de Toulouse","Rap absurde et expérimental"],
    ["Booba","Kaaris","Duc de Boulogne, rap agressif","Rap brutal et international"],
    ["Médine","Kery James","Rap engagé et politique du Havre","Rap engagé et spirituel parisien"],
    ["IAM","NTM","Pionniers du rap marseillais","Pionniers du rap saint-dyonisien"],
    ["Freeze Corleone","Koba LaD","Rap sombre et ésotérique","Rap drill violent et controversé"],
    ["Lacrim","Rohff","Rap street international","Rap du 94, l'un des pionniers"],
    ["Drake","J. Cole","Rap mélodieux de Toronto","Rap introspectif de Caroline du Nord"],
    ["Kendrick Lamar","J. Cole","Meilleur rappeur vivant selon beaucoup","Rap conscient sans features"],
    ["Travis Scott","Future","Trap atmosphérique d'Houston","Trap mélancolique d'Atlanta"],
    ["Eminem","50 Cent","Rap technique de Detroit","Rap street de New York"],
    ["Jay-Z","Nas","Mogul du rap new-yorkais","Légende du rap de Queensbridge"],
    ["Kanye West","Kid Cudi","Génie controversé de Chicago","Rap introspectif et mélancolique d'Ohio"],
    ["Post Malone","Juice WRLD","Rap pop tatoué de Dallas","Rap pop disparu trop tôt"],
    ["Cardi B","Megan Thee Stallion","Trap féminin provocateur de New York","Rap féminin texan"],
    ["Tyler the Creator","Frank Ocean","Rap expérimental de Los Angeles","R&B avant-gardiste de Los Angeles"],
    ["Lil Baby","Gunna","Trap d'Atlanta ultra populaire","Trap mélodieuse d'Atlanta"],
    ["Michael Jackson","Prince","Roi de la pop","Génie de Minneapolis, funk et rock"],
    ["Elvis Presley","Chuck Berry","Roi du rock'n'roll blanc","Fondateur du rock'n'roll noir"],
    ["The Beatles","The Rolling Stones","Quatre de Liverpool qui ont changé la musique","Band anglais du rock rebelle"],
    ["David Bowie","Elton John","Caméléon du rock britannique","Piano et plumes du rock britannique"],
    ["Beyoncé","Rihanna","Queen Bey, icône R&B de Houston","Reine de la Barbade, pop et mode"],
    ["Taylor Swift","Ariana Grande","Pop country devenue pop mondiale","Pop R&B aux notes très aiguës"],
    ["Lady Gaga","Katy Perry","Pop provocatrice et théâtrale","Pop colorée et accessible"],
    ["Billie Eilish","Olivia Rodrigo","Pop sombre de Los Angeles","Pop punk émotionnelle de Disney"],
    ["Dua Lipa","Ava Max","Pop disco albanaise de Londres","Pop dramatique albanaise des USA"],
    ["Adele","Amy Winehouse","Soul britannique aux grandes voix","Soul rétro britannique tragique"],
    ["Lana Del Rey","Lorde","Pop mélancolique cinématographique","Pop indé atmosphérique de Nouvelle-Zélande"],
    ["Coldplay","U2","Rock alternatif britannique à stades","Rock alternatif irlandais à stades"],
    ["Justin Bieber","Shawn Mendes","Pop canadien depuis l'enfance","Pop folk canadien à la guitare"],
    ["Nirvana","Pearl Jam","Grunge de Seattle, Kurt Cobain","Grunge de Seattle, Eddie Vedder"],
    ["Red Hot Chili Peppers","Foo Fighters","Funk rock de Los Angeles","Rock de Dave Grohl ex-Nirvana"],
    ["Metallica","Slayer","Thrash metal californien accessible","Thrash metal californien extrême"],
    ["Guns N' Roses","Aerosmith","Hard rock de Los Angeles des 80s","Hard rock de Boston des 70s"],
    ["Linkin Park","System of a Down","Nu metal californien rap-rock","Metal arménien politique et bizarre"],
    ["Green Day","Blink-182","Punk rock californien engagé","Pop punk californien adolescent"],
    ["Muse","Radiohead","Rock progressif britannique grandiloquent","Rock alternatif britannique expérimental"],
    ["Arctic Monkeys","The Strokes","Rock indé de Sheffield","Rock indé de New York"],
    ["Queen","Led Zeppelin","Rock théâtral de Freddie Mercury","Hard rock de Robert Plant et Jimmy Page"],
    ["Daft Punk","Justice","Robots français de la house","Duo français du rock électronique"],
    ["Calvin Harris","David Guetta","DJ écossais roi de l'EDM pop","DJ français roi de l'EDM mondiale"],
    ["Avicii","Martin Garrix","Pioneer suédois de la progressive house","DJ néerlandais de l'EDM mainstream"],
    ["France","Espagne","République à Paris, tour Eiffel","Royaume à Madrid, Sagrada Familia"],
    ["Italie","Grèce","Botte méditerranéenne, pizza et pasta","Berceau de la démocratie, îles et oliviers"],
    ["Japon","Corée du Sud","Empire du Soleil Levant, sushi et anime","K-pop, Samsung et kimchi"],
    ["Brésil","Argentine","Plus grand pays d'Amérique du Sud, carnaval","Pays du tango et de Messi"],
    ["États-Unis","Canada","Première puissance mondiale, Hollywood","Grand nord, sirop d'érable"],
    ["Allemagne","Autriche","Première économie européenne, bière et Oktoberfest","Pays de Mozart et des Alpes"],
    ["Maroc","Tunisie","Royaume du Maghreb, Marrakech et medinas","République du Maghreb, Carthage"],
    ["Inde","Pakistan","Géant asiatique, Taj Mahal et yoga","Voisin et rival de l'Inde"],
    ["Chine","Vietnam","Milliard d'habitants, Grande Muraille","Pho et baie d'Along"],
    ["Russie","Ukraine","Plus grand pays du monde","Pays des tournesols envahi en 2022"],
    ["Mexique","Colombie","Pays des tacos et des pyramides aztèques","Pays du café et des émeraudes"],
    ["Australie","Nouvelle-Zélande","Île-continent, kangourous et surfeurs","Île du bout du monde, Maori et kiwis"],
    ["Arabie Saoudite","Émirats arabes unis","Pétrole, Mecque et désert","Dubaï, burj et modernité"],
    ["Suède","Norvège","IKEA, Nobel et Vikings blonds","Fjords, pétrole et Vikings roux"],
    ["Portugal","Pays-Bas","Explorateurs de l'Atlantique, pasteis de nata","Tulipes, moulins et Rembrandt"],
    ["Turquie","Iran","Entre Europe et Asie, Bosphore et Erdogan","République islamique, Persépolis et Téhéran"],
    ["Égypte","Éthiopie","Pharaons, Nil et pyramides","Café arabica, Haile Sélassié"],
    ["Nigeria","Afrique du Sud","Géant démographique africain","Nation arc-en-ciel, Mandela et Johannesburg"],
    ["Pérou","Chili","Machu Picchu et civilisation inca","Long ruban côtier, Atacama et vin"],
    ["Belgique","Suisse","Chocolat, bières trappistes et EU","Banques, montres et neutralité"],
    ["Paris","Rome","Ville Lumière, tour Eiffel","Ville éternelle, Colisée"],
    ["Londres","Berlin","Big Ben et red bus","Mur tombé, techno et histoire divisée"],
    ["New York","Los Angeles","Statue de la Liberté et Wall Street","Hollywood et soleil de Californie"],
    ["Tokyo","Séoul","Capitale du Japon, sushi et néons","Capitale de la K-pop et du kimchi"],
    ["Dubai","Abu Dhabi","Burj Khalifa et centres commerciaux","Capitale des Émirats arabes unis"],
    ["Sydney","Melbourne","Opéra iconique et harbour bridge","Capitale culturelle d'Australie"],
    ["Barcelone","Madrid","Sagrada Familia et Gaudí","Capitale espagnole et Prado"],
    ["Amsterdam","Bruxelles","Canaux, vélos et Rijksmuseum","Capitale de l'Europe et gaufres"],
    ["Istanbul","Athènes","Pont entre deux continents, Bosphore","Acropole et berceau de la démocratie"],
    ["Rio de Janeiro","São Paulo","Corcovado et carnaval","Mégapole économique du Brésil"],
    ["Mumbai","New Delhi","Hollywood indien, Bollywood","Capitale de l'Inde et Red Fort"],
    ["Moscou","Saint-Pétersbourg","Kremlin et place Rouge","Venise du Nord et Ermitage"],
    ["Le Caire","Casablanca","Pyramides de Gizeh et Nil","Plus grande ville du Maroc, Rick's Café"],
    ["Mexico","Buenos Aires","Aztèques et lucha libre","Tango, bœuf et Obelisco"],
    ["Pékin","Shanghai","Cité Interdite et Grande Muraille","Skyline futuriste et concession française"],
    ["Singapour","Hong Kong","Cité-État propre et multiethnique","Ancienne colonie britannique et dim sum"],
    ["Nairobi","Lagos","Capitale du Kenya, safari et technologie","Mégapole nigériane et Nollywood"],
    ["Chicago","Boston","Lac Michigan et architecture","Marathon et MIT"],
    ["Lyon","Marseille","Capitale gastronomique française","Cité phocéenne et bouillabaisse"],
    ["Lisbonne","Porto","Capitale du Portugal, tramways et fado","Ville du vin de Porto et azulejos"],
    ["Vodka","Tequila","Alcool neutre de céréales russe","Alcool mexicain d'agave bleu"],
    ["Rhum","Whisky","Alcool de canne à sucre des Caraïbes","Alcool de céréales malté d'Écosse"],
    ["Gin","Vodka","Alcool parfumé au genévrier","Alcool neutre de céréales"],
    ["Champagne","Prosecco","Vin effervescent de la région Champagne","Vin pétillant italien de Vénétie"],
    ["Bordeaux","Bourgogne","Grand vin rouge du Sud-Ouest français","Grand vin rouge de la Côte d'Or"],
    ["Bière","Cidre","Fermentation du houblon et de l'orge","Fermentation des pommes"],
    ["Whisky","Bourbon","Alcool de céréales malté écossais","Alcool de maïs américain vieilli en fût"],
    ["Tequila","Mezcal","Agave bleu distillé en Jalisco","Agave fumé distillé artisanalement"],
    ["Porto","Sherry","Vin fortifié du Portugal","Vin fortifié d'Andalousie"],
    ["Sake","Soju","Alcool de riz japonais","Alcool de céréales coréen"],
    ["Absinthe","Pastis","Liqueur verte à la grande absinthe","Anisé provençal sans grande absinthe"],
    ["Mojito","Daiquiri","Cocktail rhum menthe citron vert","Cocktail rhum citron sucre"],
    ["Martini","Negroni","Gin et vermouth sec avec olive","Gin Campari et vermouth rouge"],
    ["Amaretto","Baileys","Liqueur italienne aux amandes","Crème irlandaise au whisky"],
    ["Chartreuse","Bénédictine","Liqueur verte des moines chartreux","Liqueur normande des moines bénédictins"],
    ["Sangria","Mulled wine","Vin rouge fruité espagnol servi froid","Vin chaud épicé de Noël"],
    ["IPA","Stout","Bière amère très houblonnée","Bière brune épaisse comme la Guinness"],
    ["Sauvignon Blanc","Chardonnay","Cépage blanc vif et minéral","Cépage blanc ample et boisé"],
    ["Lionel Messi","Cristiano Ronaldo","Argentin au Ballon d'Or record","Portugais aux abdos et aux golaços"],
    ["Kylian Mbappé","Neymar","Phénomène français du Real Madrid","Brésilien flamboyant au dribble fou"],
    ["LeBron James","Michael Jordan","King James, le meilleur actuel","MJ, le meilleur de tous les temps"],
    ["Roger Federer","Rafael Nadal","Maître du jeu sur gazon","Roi de la terre battue"],
    ["Novak Djokovic","Rafael Nadal","Le plus titré en Grand Chelem","Roi des Grands Chelems sur terre battue"],
    ["Serena Williams","Naomi Osaka","Reine du tennis américaine","Successeuse nippo-américaine du tennis"],
    ["Usain Bolt","Carl Lewis","Homme le plus rapide de l'histoire","Sprinter américain 4 fois champion olympique"],
    ["Muhammad Ali","Mike Tyson","Le plus grand, poète et boxeur","Iron Mike, le plus jeune champion du monde"],
    ["Michael Phelps","Ian Thorpe","23 médailles d'or olympiques en natation","Torpille australienne aux grands pieds"],
    ["Tiger Woods","Phil Mickelson","Révolution du golf mondial","Lefty, éternel rival de Woods"],
    ["Lewis Hamilton","Max Verstappen","7 titres mondiaux en F1","Champion F1 néerlandais qui a détrôné Hamilton"],
    ["Michael Schumacher","Ayrton Senna","Baron Rouge, 7 titres F1","Génie brésilien de la F1 mort en 1994"],
    ["Zinedine Zidane","Ronaldinho","Génie français de la Coupe du Monde 98","Brésilien souriant au jeu magique"],
    ["Thierry Henry","Ronaldo Nazario","Meilleur buteur de l'équipe de France","R9, phénomène brésilien avant les blessures"],
    ["Pelé","Diego Maradona","Roi du football, triple champion du monde","Main de Dieu, dieu du football argentin"],
    ["Simone Biles","Nadia Comaneci","Gymnaste américaine la plus titrée","Première à obtenir un 10 parfait en gym"],
    ["Didier Drogba","Samuel Eto'o","Légende ivoirienne de Chelsea","Légende camerounaise du Barça et de l'Inter"],
    ["Tony Hawk","Shaun White","Parrain du skateboard professionnel","Double champion olympique de snowboard"],
    ["Valentino Rossi","Marc Marquez","The Doctor, 9 titres mondiaux en moto","Phénomène espagnol de MotoGP"],
    ["Ronaldo Nazario","Zinedine Zidane","R9, le phénomène brésilien","Zizou, le génie français"]
,
    ["ChatGPT","Encyclopédie","",""],
    ["Mot de passe","Clé","",""],
    ["Antivirus","Vaccin","",""],
    ["Cloud","Cerveau","",""],
    ["Filtre Instagram","Maquillage","",""],
    ["Casting","Entretien d'embauche","",""],
    ["Frontière","Clôture","",""],
    ["Discours","Bande-annonce","",""],
    ["Référendum","Divorce","",""],
    ["Coup d'état","Démocratie","",""],
    ["Staline","Nelson Mandela","",""],
    ["Carte postale","Story","",""],
    ["Bière","Matcha","",""],
    ["Arbitre","Manager","",""],
    ["Penalty","Examen","",""],
    ["Banc de touche","Salle d'attente","",""],
    ["Carton rouge","Licenciement","",""],
    ["Transfert","Infidélité","",""],
    ["Hat-trick","Jackpot","",""],
    ["Capitaine","Parent délégué","",""],
    ["Dopage","Triche","",""],
    ["Coach","Psy","",""],
    ["Supporter","Croyant","",""]
  ],
  Difficile: [
    ["Brie","Camembert","Fromage à pâte molle de Seine-et-Marne","Fromage à pâte molle normand"],
    ["Roquefort","Gorgonzola","Bleu du Rouergue au lait de brebis","Bleu lombard au lait de vache"],
    ["Parmesan","Pecorino","Fromage dur de vache padouan affiné 24 mois","Fromage dur de brebis romain plus salé"],
    ["Prosciutto","Coppa","Jambon cru de Parme ou San Daniele","Charcuterie de cou ou d'épaule italienne"],
    ["Latte","Flat white","Espresso allongé de lait avec mousse épaisse","Espresso allongé de lait avec mousse très fine"],
    ["Macchiato","Cortado","Espresso taché d'une larme de lait","Espresso coupé de lait à parts égales"],
    ["Focaccia","Ciabatta","Pain plat huilé et garni","Pain blanc aux grandes alvéoles"],
    ["Cabernet Sauvignon","Merlot","Cépage rouge tanin, base du Bordeaux","Cépage rouge souple et fruité"],
    ["Chardonnay","Viognier","Cépage blanc de Bourgogne","Cépage blanc du Rhône septentrional"],
    ["Calvados","Pommeau","Eau-de-vie de cidre normande","Mélange de calvados et jus de pomme"],
    ["Chablis","Bordeaux","Vin blanc de Bourgogne minéral","Grand vignoble rouge du Sud-Ouest"],
    ["Sancerre","Pouilly-Fumé","Blanc de Loire au sauvignon de l'Cher","Blanc de Loire au sauvignon de la Nièvre"],
    ["Cognac","Armagnac","Eau-de-vie charentaise double distillée","Eau-de-vie gasconne simple distillée"],
    ["Marc","Grappa","Eau-de-vie de marc française","Eau-de-vie de marc italienne"],
    ["Hollandaise","Béarnaise","Sauce émulsionnée au citron pour poisson","Sauce émulsionnée à l'estragon pour viande"],
    ["Brunoise","Macédoine","Légumes taillés en tout petits dés de 1mm","Fruits ou légumes taillés en dés de 5mm"],
    ["Roux blanc","Roux brun","Farine et beurre cuits sans coloration","Farine et beurre cuits jusqu'à légère coloration"],
    ["Bisque","Consommé","Soupe crémeuse de crustacés","Bouillon clarifié et concentré"],
    ["Fumet","Fond","Bouillon de poisson concentré","Bouillon de viande ou légumes concentré"],
    ["Salmis","Civet","Gibier à plumes rôti puis mijoté","Gibier à poils mijoté dans son sang"],
    ["Navarin","Fricassée","Ragoût d'agneau printanier","Viande blanche cuite sans coloration"],
    ["Julienne","Chiffonnade","Légumes taillés en bâtonnets fins","Herbes ou feuilles taillées en rubans fins"],
    ["Mirepoix","Matignon","Garniture aromatique en gros dés cuite longtemps","Garniture aromatique en petits dés cuite doucement"],
    ["Soufflé","Quenelle","Préparation gonflée à la cuisson","Préparation en forme d'ovale moulée à la cuillère"],
    ["Terrine","Pâté en croûte","Charcuterie cuite dans un moule sans pâte","Charcuterie enveloppée dans une pâte feuilletée"],
    ["EBITDA","EBIT","Résultat avant amortissements, intérêts et impôts","Résultat avant intérêts et impôts seulement"],
    ["ROE","ROA","Rentabilité des fonds propres","Rentabilité de tous les actifs"],
    ["Duration","Convexité","Sensibilité d'une obligation aux taux au 1er ordre","Sensibilité d'une obligation aux taux au 2e ordre"],
    ["Warrant","Option","Droit d'achat émis par la société elle-même","Contrat dérivé d'achat entre investisseurs"],
    ["Future","Forward","Contrat à terme standardisé coté en bourse","Contrat à terme négocié de gré à gré"],
    ["LBO","MBO","Rachat d'entreprise par de la dette","Rachat d'entreprise par ses propres managers"],
    ["WACC","CAPM","Coût moyen pondéré du capital","Modèle d'évaluation par le risque de marché"],
    ["OCA","OBSA","Obligation convertible en actions","Obligation avec bon de souscription d'actions"],
    ["Due diligence","Data room","Audit approfondi avant une acquisition","Espace documentaire sécurisé pour cet audit"],
    ["PIK","Cash pay","Intérêts payés en nature ajoutés à la dette","Intérêts payés en cash régulièrement"],
    ["IRR","MOIC","Taux de rendement interne d'un investissement","Multiple du capital investi"],
    ["GP","LP","Gestionnaire du fonds qui investit","Investisseur qui apporte les capitaux"],
    ["Covenant financier","Covenant non financier","Ratio financier à respecter comme dette sur EBITDA","Obligation comportementale comme pas de dividendes"],
    ["Titrisation","Défaisance","Transformer des créances en titres négociables","Déconsolidation d'actifs par cession à un tiers"],
    ["Mezzanine","Senior","Dette subordonnée à rémunération plus élevée","Dette prioritaire à rémunération plus basse"],
    ["TRS","CDS","Swap de performance totale sur actif","Swap de défaut de crédit"],
    ["CLO","CDO","Obligation adossée à des prêts leveragés","Obligation adossée à des créances diverses"],
    ["Goodwill","Écart d'acquisition","Actif incorporel issu d'un surpayement","Différence entre prix payé et valeur des actifs"],
    ["Mark to market","Mark to model","Valorisation à la valeur de marché actuelle","Valorisation par un modèle interne"],
    ["NDA","LOI","Accord de confidentialité avant une transaction","Lettre d'intention non contraignante"],
    ["Artère","Veine","Vaisseau qui part du cœur sous pression","Vaisseau qui revient au cœur"],
    ["Systole","Diastole","Contraction du cœur qui éjecte le sang","Relaxation du cœur qui se remplit"],
    ["Sepsis","Choc septique","Infection généralisée qui dérègle l'organisme","Sepsis avec défaillance circulatoire grave"],
    ["Pharmacocinétique","Pharmacodynamie","Ce que le corps fait au médicament","Ce que le médicament fait au corps"],
    ["Sensibilité","Spécificité","Capacité à détecter les vrais malades","Capacité à identifier les vrais sains"],
    ["LTP","LTD","Renforcement durable d'une synapse","Affaiblissement durable d'une synapse"],
    ["GABA","Glutamate","Principal neurotransmetteur inhibiteur du cerveau","Principal neurotransmetteur excitateur"],
    ["Ischémie","Nécrose","Manque de sang temporairement réversible","Mort cellulaire irréversible"],
    ["IRM","PET scan","Imagerie par résonance magnétique anatomique","Imagerie nucléaire de l'activité métabolique"],
    ["Mitose","Méiose","Division cellulaire qui donne 2 cellules identiques","Division qui donne 4 cellules sexuelles"],
    ["Transcription","Traduction","Copier l'ADN en ARN messager","Lire l'ARN pour fabriquer une protéine"],
    ["CRISPR","ARN interférence","Ciseaux moléculaires pour modifier l'ADN","Bloquer l'expression d'un gène ciblé"],
    ["Sérotonine","Dopamine","Neurotransmetteur du bien-être et de l'humeur","Neurotransmetteur du plaisir et de la récompense"],
    ["Adrénaline","Noradrénaline","Hormone du stress aigu et de l'urgence","Neurotransmetteur du maintien de l'éveil"],
    ["Cortisol","Mélatonine","Hormone du stress chronique produite le matin","Hormone du sommeil produite la nuit"],
    ["Axone","Dendrite","Prolongement qui transmet l'influx nerveux","Prolongement qui reçoit l'influx nerveux"],
    ["Hippocampe","Amygdale","Structure cérébrale de la mémoire","Structure cérébrale des émotions et de la peur"],
    ["Mémoire déclarative","Mémoire procédurale","Mémoire des faits et des souvenirs","Mémoire des gestes et automatismes"],
    ["Embolie","Thrombose","Obstruction par un caillot venu d'ailleurs","Obstruction par un caillot formé sur place"],
    ["Biopsie","Ponction","Prélèvement de tissu pour analyse","Prélèvement de liquide pour analyse"],
    ["Loi","Décret","Texte voté par le Parlement","Texte signé par l'exécutif sans vote"],
    ["Ordonnance","Arrêté","Texte gouvernemental autorisé par le Parlement","Décision administrative individuelle"],
    ["Inculpé","Prévenu","Mis en examen pour un crime","Mis en cause pour un délit"],
    ["Garde à vue","Détention provisoire","Rétention courte pendant l'enquête","Prison avant le jugement définitif"],
    ["Évasion fiscale","Optimisation fiscale","Illégal, cacher de l'argent au fisc","Légal, réduire ses impôts au maximum"],
    ["Corruption","Concussion","Fonctionnaire qui reçoit de l'argent illégalement","Fonctionnaire qui perçoit des sommes indues"],
    ["Common law","Droit romano-germanique","Droit basé sur la jurisprudence en Angleterre","Droit basé sur des codes écrits en France"],
    ["Libération conditionnelle","Semi-liberté","Sortie de prison avant la fin de peine","Sortie partielle en journée avec retour la nuit"],
    ["Abus de bien social","Détournement de fonds","Dirigeant qui utilise les biens de sa société","Personne qui détourne des fonds qui lui sont confiés"],
    ["Blanchiment","Fraude fiscale","Rendre légal de l'argent sale","Dissimuler des revenus au fisc"],
    ["Propriété intellectuelle","Droit d'auteur","Ensemble des droits sur les créations","Droit spécifique des auteurs sur leurs œuvres"],
    ["Déontologie","Éthique des vertus","La morale par le devoir et les règles","La morale par le caractère et les vertus"],
    ["Empirisme","Rationalisme","On connaît par l'expérience sensible","On connaît par la raison pure"],
    ["Stoïcisme","Épicurisme","Maîtriser ses passions pour être libre","Chercher le plaisir simple et paisible"],
    ["Existentialisme","Nihilisme","L'existence précède l'essence selon Sartre","La vie n'a pas de sens intrinsèque"],
    ["Phénoménologie","Herméneutique","Étude des phénomènes vécus consciemment","Art d'interpréter les textes et symboles"],
    ["Métaphore","Métonymie","Remplacer par comparaison implicite","Désigner par un élément lié à la chose"],
    ["Ironie","Sarcasme","Dire le contraire avec finesse","Dire le contraire avec cruauté"],
    ["Oxymore","Paradoxe","Deux contraires réunis en un terme","Affirmation vraie mais logiquement impossible"],
    ["Anaphore","Épiphore","Répétition en début de chaque phrase","Répétition en fin de chaque phrase"],
    ["Allégorie","Parabole","Récit symbolique étendu comme La Fontaine","Histoire courte à morale comme dans la Bible"],
    ["Sonnet","Ode","Poème de 14 vers codifiés","Poème lyrique d'éloge"],
    ["Palindrome","Lipogramme","Mot ou phrase qui se lit dans les deux sens","Texte qui exclut volontairement une lettre"],
    ["Acrostiche","Anagramme","Premières lettres forment un mot","Lettres mélangées forment un autre mot"],
    ["Dialectique","Rhétorique","Raisonnement par thèse, antithèse, synthèse","Art de persuader par le discours"],
    ["Tautologie","Contradiction","Affirmation toujours vraie par structure","Affirmation toujours fausse par structure"],
    ["A priori","A posteriori","Connaissance indépendante de l'expérience","Connaissance fondée sur l'expérience"],
    ["Essentialisme","Nominalisme","Les universaux existent réellement","Les universaux ne sont que des mots"],
    ["Baroque","Rococo","Style exubérant et dramatique du XVIIe siècle","Style ornemental léger et pastel du XVIIIe siècle"],
    ["Impressionnisme","Post-impressionnisme","Capturer la lumière et l'instant comme Monet","Réagir à l'impressionnisme comme Van Gogh"],
    ["Cubisme","Futurisme","Fragmenter les formes comme Picasso","Représenter le mouvement et la vitesse"],
    ["Art déco","Art nouveau","Géométrique et luxueux dans les années 20","Organique et végétal autour de 1900"],
    ["Gothique","Roman","Arcs brisés, vitraux, cathédrales légères","Arcs en plein cintre et murs épais"],
    ["Sonate","Symphonie","Forme musicale pour instrument seul ou duo","Forme musicale pour orchestre complet"],
    ["Fugue","Canon","Contrepoint complexe à entrées successives","Imitation simple à entrées régulières"],
    ["Allegro","Vivace","Tempo rapide","Tempo très vif, plus rapide qu'allegro"],
    ["Andante","Adagio","Tempo modéré, allure de marche","Tempo lent et expressif"],
    ["Tonalité","Modalité","Système majeur-mineur depuis le XVIIe siècle","Système des modes médiévaux et anciens"],
    ["Chromatisme","Diatonisme","Utiliser les demi-tons entre les notes","Utiliser uniquement les tons de la gamme"],
    ["Musique concrète","Électroacoustique","Sons du monde réel enregistrés et manipulés","Sons générés ou transformés électroniquement"],
    ["Fresque","Mosaïque","Peinture murale sur enduit frais","Image formée de petites pièces colorées"],
    ["Lithographie","Sérigraphie","Impression par dessin sur pierre","Impression par pochoir sur tissu ou papier"],
    ["Fission nucléaire","Fusion nucléaire","Casser un noyau lourd pour libérer de l'énergie","Fusionner deux noyaux légers comme le soleil"],
    ["Réfraction","Réflexion","Déviation d'une onde qui change de milieu","Renvoi d'une onde sur une surface"],
    ["Métabolisme","Anabolisme","Ensemble des réactions chimiques vitales","Construction de molécules complexes dans le corps"],
    ["Relativité restreinte","Relativité générale","Vitesse de la lumière constante, Einstein 1905","Gravité comme courbure de l'espace-temps 1915"],
    ["Intrication quantique","Superposition quantique","Deux particules liées quelle que soit la distance","Particule dans plusieurs états simultanément"],
    ["Boson","Fermion","Particule qui transporte une force comme le photon","Particule de matière comme l'électron"],
    ["Isomère","Énantiomère","Même formule chimique, structures différentes","Isomères en images miroir non superposables"],
    ["Forçage radiatif","Rétroaction climatique","Perturbation initiale du bilan énergétique terrestre","Amplification ou atténuation de ce forçage"],
    ["Neutralité carbone","Zéro émission net","Équilibre entre émissions et absorptions de CO2","Objectif de ne plus émettre du tout"],
    ["Céphéide","RR Lyrae","Étoile variable massive utilisée comme règle cosmique","Étoile variable de faible masse dans les amas"],
    ["Espace de Hilbert","Espace de Banach","Espace vectoriel avec produit scalaire complet","Espace vectoriel normé complet"],
    ["Martingale","Mouvement brownien","Processus dont l'espérance est constante","Processus aléatoire continu sans mémoire"],
    ["Groupe","Anneau","Structure algébrique à une loi interne","Structure algébrique à deux lois internes"],
    ["Homomorphisme","Isomorphisme","Application qui conserve la structure","Bijection qui conserve la structure"],
    ["Névrose","Psychose","Trouble avec conscience du problème","Trouble avec rupture avec la réalité"],
    ["Transfert","Contre-transfert","Patient qui projette sur le thérapeute","Thérapeute qui réagit émotionnellement au patient"],
    ["Sublimation","Répression","Rediriger une pulsion vers quelque chose de valorisé","Bloquer une pulsion dans l'inconscient"],
    ["Jalousie","Envie","Peur de perdre ce qu'on possède","Désir de ce que l'autre possède"],
    ["Tristesse","Mélancolie","Émotion réactionnelle passagère","État durable de chagrin doux sans cause précise"],
    ["Peur","Angoisse","Réaction à un danger identifié","Crainte diffuse sans objet précis"],
    ["Honte","Culpabilité","Sentiment d'être mauvais en soi","Sentiment d'avoir mal agi"],
    ["Lassitude","Ennui","Fatigue profonde accumulée","Vide d'occupation ou de sens"],
    ["Nostalgie","Regret","Douleur douce liée au passé révolu","Douleur amère liée à une décision passée"],
    ["Apathie","Anhédonie","Absence de motivation et d'élan vital","Incapacité à ressentir du plaisir"],
    ["Biais de confirmation","Biais de disponibilité","Ne retenir que ce qui confirme sa croyance","Juger selon ce qui vient facilement en tête"],
    ["Effet Dunning-Kruger","Syndrome de l'imposteur","Les incompétents surestiment leurs compétences","Les compétents sous-estiment leurs compétences"],
    ["Emprise","Manipulation","Contrôle total d'une personne sur une autre","Influence cachée pour servir ses intérêts"],
    ["Gaslighting","Triangulation","Faire douter quelqu'un de sa propre réalité","Introduire un tiers pour créer la jalousie"],
    ["Dissonance cognitive","Consonance cognitive","Tension entre croyances contradictoires","Cohérence entre croyances et comportements"],
    ["Motivation intrinsèque","Motivation extrinsèque","Agir pour le plaisir intérieur de l'activité","Agir pour une récompense extérieure"],
    ["Attachement anxieux","Attachement évitant","Crainte de l'abandon et besoin rassurant","Crainte de l'intimité et mise à distance"],
    ["Clivage","Dissociation","Voir les choses en tout blanc ou tout noir","Se déconnecter de ses émotions ou de la réalité"],
    ["Orgueil","Fierté","Sentiment de supériorité excessif","Satisfaction légitime de soi"],
    ["Mélancolie","Spleen","Tristesse douce et diffuse","Ennui existentiel baudelairien"]
  ]
};

// ─── UTILS ────────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    // Génère un entier non biaisé dans [0, i]
    const buf = new Uint32Array(1);
    const limit = i + 1;
    const threshold = (2 ** 32) - ((2 ** 32) % limit);
    let r;
    do {
      crypto.getRandomValues(buf);
      r = buf[0];
    } while (r >= threshold);
    const j = r % limit;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function assignRoles(n, undercovers, mrwhites) {
  const civils = n - undercovers - mrwhites;
  const roles = [
    ...Array(civils > 0 ? civils : 0).fill("Civil"),
    ...Array(undercovers).fill("Undercover"),
    ...Array(mrwhites).fill("Mr White"),
  ];
  return shuffle(roles);
}

function randInt(max) {
  // Retourne un entier uniforme dans [0, max-1] sans biais
  if (max <= 0) return 0;
  const limit = 2 ** 32;
  const threshold = limit - (limit % max);
  const buf = new Uint32Array(1);
  let r;
  do { crypto.getRandomValues(buf); r = buf[0]; } while (r >= threshold);
  return r % max;
}

function randomRoles(n) {
  // 20% de chances : tout le monde est Mr White
  if (randInt(100) < 20) {
    return { undercovers: 0, mrwhites: n };
  }

  // Sinon : majorité de Civils stricte
  // max imposteurs = floor((n-1)/2) garantit au moins 1 civil de plus
  const maxImpostors = Math.max(1, Math.floor((n - 1) / 2));
  const totalImpostors = randInt(maxImpostors) + 1; // 1 à maxImpostors

  // Répartition libre UC / MW parmi les imposteurs
  const undercovers = randInt(totalImpostors + 1); // 0 à totalImpostors
  const mrwhites = totalImpostors - undercovers;

  return { undercovers, mrwhites };
}

function pickPair(difficulty) {
  const pool = WORD_PAIRS[difficulty];
  const pair = pool[Math.floor(Math.random() * pool.length)];
  // pair = [word1, word2, def1, def2]
  return pair;
}




// ─── SCREENS ──────────────────────────────────────────────────────────────────

const styles = {
  page: {
    minHeight: "100vh", position: "relative",
    background: `radial-gradient(ellipse at 50% 0%, #1a0000 0%, #080000 60%, #000 100%)`,
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center",
    padding: "32px 20px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif",
    color: "#f5f0eb",
  },
  btn: {
    width: "100%", padding: "16px", borderRadius: 16, border: "none",
    fontWeight: 600, fontSize: 15, cursor: "pointer", marginTop: 10,
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
    letterSpacing: -0.2, transition: "opacity 0.15s ease, transform 0.15s ease",
  },
  btnPrimary: {
    background: `linear-gradient(135deg, ${RED2}, ${RED})`,
    color: "#fff", boxShadow: `0 8px 24px rgba(220,38,38,0.3)`,
  },
  btnSecondary: {
    background: "rgba(255,255,255,0.05)", color: "rgba(245,240,235,0.9)",
    border: "1px solid rgba(255,255,255,0.12)",
  },
  btnGold: {
    background: `linear-gradient(135deg, ${GOLD2}, ${GOLD})`,
    color: "#000", fontWeight: 700, boxShadow: `0 8px 24px rgba(217,119,6,0.25)`,
  },
  label: {
    fontSize: 11, fontWeight: 600, letterSpacing: 0.5,
    color: "rgba(220,38,38,0.6)", marginBottom: 10,
  },
};

function Dots({ current, total }) {
  return (
    <div style={{ display: "flex", gap: 5, marginBottom: 32, justifyContent: "center" }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{
          width: i < current ? 20 : 6, height: 4, borderRadius: 99,
          background: i < current ? `linear-gradient(90deg, ${RED2}, ${GOLD})` : "rgba(255,255,255,0.08)",
          transition: "width 0.4s cubic-bezier(0.34,1.56,0.64,1)",
        }} />
      ))}
    </div>
  );
}

function EyeLogo({ size = 28 }) {
  return (
    <svg width={size * 1.8} height={size} viewBox="0 0 54 30" style={{ display: "block", margin: "0 auto" }}>
      <defs>
        <radialGradient id="eig" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7f1d1d" />
          <stop offset="100%" stopColor="#dc2626" />
        </radialGradient>
      </defs>
      <ellipse cx="27" cy="15" rx="26" ry="14" fill="#f5f0eb" />
      <ellipse cx="27" cy="15" rx="12" ry="12" fill="url(#eig)" />
      <ellipse cx="27" cy="15" rx="6" ry="6" fill="#000" />
      <ellipse cx="30" cy="12" rx="2" ry="1.2" fill="white" opacity="0.7" />
      <ellipse cx="27" cy="15" rx="26" ry="14" fill="none" stroke="#1a0000" strokeWidth="1.2" />
    </svg>
  );
}

function BackButton({ onBack }) {
  return (
    <button onClick={onBack} style={{
      position: "absolute", top: 20, left: 20,
      width: 40, height: 40, borderRadius: 12,
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(255,255,255,0.08)",
      cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M11 4L6 9L11 14" stroke="rgba(245,240,235,0.9)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}

function DefinitionToggle({ definition }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ marginTop: 8 }}>
      <button onClick={() => setOpen(o => !o)} style={{
        background: "none", border: "none", cursor: "pointer",
        display: "flex", alignItems: "center", gap: 6,
        margin: "0 auto", padding: "6px 12px", borderRadius: 20, opacity: 0.7,
      }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle cx="7" cy="7" r="6" stroke="rgba(245,240,235,0.7)" strokeWidth="1.2"/>
          <text x="7" y="11" textAnchor="middle" fontSize="9" fill="rgba(245,240,235,0.7)" fontFamily="serif" fontStyle="italic">i</text>
        </svg>
        <span style={{ fontSize: 12, color: "rgba(245,240,235,0.7)", letterSpacing: 0.3 }}>
          {open ? "Masquer" : "Définition"}
        </span>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.25s ease" }}>
          <path d="M2 3.5L5 6.5L8 3.5" stroke="rgba(245,240,235,0.7)" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      </button>
      <div style={{ maxHeight: open ? 120 : 0, overflow: "hidden", transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)" }}>
        <div style={{ fontSize: 13, color: "rgba(245,240,235,0.6)", lineHeight: 1.6, fontStyle: "italic", padding: "10px 16px 4px", textAlign: "center" }}>
          {definition}
        </div>
      </div>
    </div>
  );
}

// ─── SPLASH ───────────────────────────────────────────────────────────────────
function Splash({ onDone }) {
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const t = [
      setTimeout(() => setPhase(1), 600),
      setTimeout(() => setPhase(2), 2000),
      setTimeout(() => setPhase(3), 3200),
      setTimeout(() => setPhase(4), 5200),
      setTimeout(() => onDone(), 6000),
    ];
    return () => t.forEach(clearTimeout);
  }, []);
  return (
    <div style={{
      minHeight: "100vh", background: "#000",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      fontFamily: "-apple-system, 'SF Pro Display', sans-serif",
      overflow: "hidden", position: "relative",
      opacity: phase === 4 ? 0 : 1, transition: phase === 4 ? "opacity 0.8s ease" : "none",
    }}>
      <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${RED}18 0%, transparent 70%)`, opacity: phase >= 1 ? 1 : 0, transition: "opacity 1.6s ease", pointerEvents: "none" }} />
      <div style={{ opacity: phase >= 1 ? 1 : 0, transform: phase >= 1 ? "scale(1)" : "scale(0.7)", transition: "opacity 1.2s ease, transform 1.4s cubic-bezier(0.34,1.2,0.64,1)", marginBottom: 48, filter: phase >= 2 ? `drop-shadow(0 0 40px ${RED}66)` : "none" }}>
        <svg width="200" height="120" viewBox="0 0 200 120" style={{ overflow: "visible" }}>
          <defs>
            <radialGradient id="siG" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#7f1d1d"/><stop offset="45%" stopColor="#991b1b"/><stop offset="100%" stopColor="#dc2626"/></radialGradient>
            <radialGradient id="siP" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#000"/><stop offset="100%" stopColor="#1a0000"/></radialGradient>
            <clipPath id="sEyeClip"><ellipse cx="100" cy="60" rx="96" ry={phase >= 1 ? 56 : 1}/></clipPath>
          </defs>
          <ellipse cx="100" cy="60" rx="96" ry={phase >= 1 ? 56 : 1} fill="#f5f0eb" style={{ transition: "ry 1s cubic-bezier(0.34,1.4,0.64,1)" }}/>
          <ellipse cx="100" cy="60" rx={phase >= 1 ? 52 : 0} ry={phase >= 1 ? 52 : 0} fill="url(#siG)" clipPath="url(#sEyeClip)" style={{ transition: "rx 1.1s ease 0.2s, ry 1.1s ease 0.2s" }}/>
          {phase >= 1 && [42,32,22].map((r,i) => <ellipse key={i} cx="100" cy="60" rx={r} ry={r} fill="none" stroke="#991b1b" strokeWidth="0.8" opacity="0.35" clipPath="url(#sEyeClip)"/>)}
          <ellipse cx="100" cy="60" rx={phase >= 2 ? 22 : phase >= 1 ? 8 : 0} ry={phase >= 2 ? 22 : phase >= 1 ? 8 : 0} fill="url(#siP)" clipPath="url(#sEyeClip)" style={{ transition: "rx 0.5s ease, ry 0.5s ease" }}/>
          {phase >= 2 && <ellipse cx="109" cy="51" rx="5.5" ry="3.5" fill="white" opacity="0.55" clipPath="url(#sEyeClip)"/>}
          {phase >= 2 && <><line x1="18" y1="56" x2="54" y2="60" stroke="#dc262638" strokeWidth="1" clipPath="url(#sEyeClip)"/><line x1="22" y1="68" x2="55" y2="63" stroke="#dc262635" strokeWidth="1" clipPath="url(#sEyeClip)"/><line x1="146" y1="57" x2="178" y2="58" stroke="#dc262638" strokeWidth="1" clipPath="url(#sEyeClip)"/><line x1="143" y1="67" x2="175" y2="65" stroke="#dc262635" strokeWidth="1" clipPath="url(#sEyeClip)"/></>}
          {phase >= 1 && [-55,-28,0,28,55].map((angle,i) => { const rad=(angle-90)*Math.PI/180; const x1=100+57*Math.cos(rad),y1=60+36*Math.sin(rad),x2=100+78*Math.cos(rad),y2=60+50*Math.sin(rad); if(y1>60) return null; return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1a0a0a" strokeWidth="2.5" strokeLinecap="round"/>; })}
          <ellipse cx="100" cy="60" rx="96" ry={phase >= 1 ? 56 : 1} fill="none" stroke="#1a0000" strokeWidth="2.5" style={{ transition: "ry 1s cubic-bezier(0.34,1.4,0.64,1)" }}/>
        </svg>
      </div>
      <div style={{ textAlign: "center", opacity: phase >= 3 ? 1 : 0, transform: phase >= 3 ? "translateY(0)" : "translateY(18px)", transition: "opacity 0.8s ease, transform 0.8s ease" }}>
        <div style={{ fontSize: 42, fontWeight: 700, letterSpacing: -1, color: "#f5f0eb", textShadow: `0 0 40px ${RED}88` }}>Undercover</div>
        <div style={{ fontSize: 13, letterSpacing: 0.3, color: "rgba(245,240,235,0.55)", marginTop: 8 }}>Qui ment parmi vous ?</div>
      </div>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)" }}/>
    </div>
  );
}

// ─── NAMES SETUP ─────────────────────────────────────────────────────────────
function NamesSetup({ playerCount, savedNames, onDone }) {
  const [names, setNames] = React.useState(
    Array.from({ length: playerCount }, (_, i) => savedNames[i] || "")
  );
  const allFilled = names.every(n => n.trim().length > 0);

  return (
    <div style={styles.page}>
      <div style={{ width: "100%", maxWidth: 360 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <EyeLogo size={22}/>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: -0.5, marginTop: 14, color: "#f5f0eb" }}>
            Qui joue ?
          </div>
          <div style={{ fontSize: 13, color: "rgba(245,240,235,0.55)", marginTop: 6 }}>
            Entre le prénom de chaque joueur
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
          {names.map((name, i) => (
            <input key={i} value={name}
              onChange={e => { const n = [...names]; n[i] = e.target.value; setNames(n); }}
              placeholder={`Joueur ${i + 1}`}
              style={{
                padding: "14px 18px", borderRadius: 14,
                border: `1.5px solid ${name.trim() ? "rgba(220,38,38,0.35)" : "rgba(255,255,255,0.08)"}`,
                background: "rgba(255,255,255,0.04)", color: "#f5f0eb",
                fontSize: 16, fontFamily: "-apple-system, sans-serif",
                outline: "none", transition: "border-color 0.2s ease",
              }}
            />
          ))}
        </div>

        <button onClick={() => onDone(names.map((n, i) => n.trim() || `Joueur ${i + 1}`))}
          style={{ ...styles.btn, ...styles.btnPrimary, opacity: 1 }}>
          Confirmer
        </button>
      </div>
    </div>
  );
}

// ─── SETUP ────────────────────────────────────────────────────────────────────
function Setup({ playerNames, onStart }) {
  const [players, setPlayers] = React.useState(playerNames.length || 5);
  const [diff, setDiff] = React.useState("Moyen");
  const [mode, setMode] = React.useState("classique");
  const [customU, setCustomU] = React.useState(1);
  const [customW, setCustomW] = React.useState(0);

  const maxSpecial = players - 1;
  const safeU = Math.min(customU, maxSpecial - customW);
  const safeW = Math.min(customW, maxSpecial - safeU);
  const civils = players - safeU - safeW;

  function handleStart() {
    if (mode === "classique") {
      const u = players <= 4 ? 1 : players === 5 ? 1 : 2;
      const w = players <= 4 ? 0 : 1;
      onStart(players, diff, u, w, false);
    } else if (mode === "custom") {
      onStart(players, diff, safeU, safeW, false);
    } else {
      onStart(players, diff, 0, 0, true);
    }
  }

  function defaultComp(n) {
    if (n <= 4) return `${n-1} Civil${n>2?"s":""} · 1 Undercover`;
    if (n === 5) return "3 Civils · 1 Undercover · 1 Mr White";
    return `${n-3} Civil${n-3>1?"s":""} · 2 Undercover · 1 Mr White`;
  }

  const divider = <div style={{ height: 1, background: "rgba(220,38,38,0.1)", margin: "20px 0" }}/>;

  return (
    <div style={styles.page}>
      <div style={{ width: "100%", maxWidth: 360 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <EyeLogo size={22}/>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.8, marginTop: 14, color: "#f5f0eb" }}>Undercover</div>
          <div style={{ fontSize: 13, color: "rgba(245,240,235,0.55)", marginTop: 4 }}>Qui ment parmi vous ?</div>
        </div>

        {/* Players */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={styles.label}>Joueurs</div>
            <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)" }}>
              {playerNames.slice(0, players).join(", ")}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {[3,4,5,6,7,8,9,10].map(n => (
              <button key={n} onClick={() => setPlayers(n)} style={{
                width: 48, height: 48, borderRadius: 14,
                border: `1.5px solid ${players===n ? RED : "rgba(255,255,255,0.07)"}`,
                fontWeight: 600, fontSize: 16, cursor: "pointer",
                background: players===n ? "rgba(220,38,38,0.15)" : "rgba(255,255,255,0.03)",
                color: players===n ? "#f5f0eb" : "rgba(245,240,235,0.55)",
                transition: "all 0.2s ease",
              }}>{n}</button>
            ))}
          </div>
        </div>

        {divider}

        {/* Difficulty */}
        <div style={{ marginBottom: 20 }}>
          <div style={styles.label}>Difficulté</div>
          <div style={{ display: "flex", gap: 8 }}>
            {["Facile","Moyen","Difficile"].map(d => (
              <button key={d} onClick={() => setDiff(d)} style={{
                flex: 1, padding: "13px 8px", borderRadius: 14,
                border: `1.5px solid ${diff===d ? GOLD : "rgba(255,255,255,0.07)"}`,
                fontWeight: 600, fontSize: 13, cursor: "pointer",
                background: diff===d ? "rgba(217,119,6,0.12)" : "rgba(255,255,255,0.03)",
                color: diff===d ? GOLD : "rgba(245,240,235,0.55)",
                transition: "all 0.2s ease",
              }}>{d}</button>
            ))}
          </div>
        </div>

        {/* Mode */}
        <div style={{ marginBottom: 20 }}>
          <div style={styles.label}>Mode</div>
          <div style={{ display: "flex", gap: 8 }}>
            {[["classique","Classique"],["custom","Perso"],["aleatoire","Aléatoire"]].map(([val,label]) => (
              <button key={val} onClick={() => setMode(val)} style={{
                flex: 1, padding: "13px 8px", borderRadius: 14,
                border: `1.5px solid ${mode===val ? RED : "rgba(255,255,255,0.07)"}`,
                fontWeight: 600, fontSize: 12, cursor: "pointer",
                background: mode===val ? "rgba(220,38,38,0.12)" : "rgba(255,255,255,0.03)",
                color: mode===val ? "#f5f0eb" : "rgba(245,240,235,0.55)",
                transition: "all 0.2s ease",
              }}>{label}</button>
            ))}
          </div>
        </div>

        {mode === "classique" && (
          <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: "12px 16px", marginBottom: 20, fontSize: 13, color: "rgba(245,240,235,0.55)", textAlign: "center" }}>
            {defaultComp(players)}
          </div>
        )}
        {mode === "custom" && (
          <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: "20px 16px", marginBottom: 20 }}>
            <div style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 13, color: "rgba(245,240,235,0.55)" }}>Undercover</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: RED }}>{safeU}</span>
              </div>
              <input type="range" min={0} max={maxSpecial} value={safeU}
                onChange={e => setCustomU(Math.min(+e.target.value, maxSpecial - customW))}
                style={{ width: "100%", accentColor: RED }}/>
            </div>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 13, color: "rgba(245,240,235,0.55)" }}>Mr White</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: GOLD }}>{safeW}</span>
              </div>
              <input type="range" min={0} max={maxSpecial} value={safeW}
                onChange={e => setCustomW(Math.min(+e.target.value, maxSpecial - customU))}
                style={{ width: "100%", accentColor: GOLD }}/>
            </div>
            {civils <= 0 && <div style={{ marginTop: 12, fontSize: 12, color: RED, textAlign: "center" }}>Aucun civil</div>}
          </div>
        )}
        {mode === "aleatoire" && (
          <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: "20px 16px", marginBottom: 20, textAlign: "center" }}>
            <div style={{ fontSize: 13, color: "rgba(245,240,235,0.55)", lineHeight: 1.7 }}>
              Composition secrète.<br/><span style={{ fontSize: 12, color: "rgba(245,240,235,0.3)" }}>Tout peut arriver.</span>
            </div>
          </div>
        )}

        <button onClick={handleStart} style={{ ...styles.btn, ...styles.btnPrimary }}>
          Commencer
        </button>
      </div>
    </div>
  );
}

// ─── REVEAL ───────────────────────────────────────────────────────────────────
function Reveal({ playerIndex, totalPlayers, role, word, definition, playerName, onNext, onBack }) {
  const [phase, setPhase] = React.useState("pass");
  const [wordVisible, setWordVisible] = React.useState(false);

  function handleReveal() { setPhase("show"); setTimeout(() => setWordVisible(true), 80); }
  function handleNext() { setWordVisible(false); setPhase("pass"); onNext(); }

  return (
    <div style={styles.page}>
      <div style={{ width: "100%", maxWidth: 360 }}>
        <Dots current={2} total={4}/>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)", letterSpacing: 0.5, marginBottom: 4 }}>
            {playerIndex + 1} sur {totalPlayers}
          </div>
          <div style={{ width: 32, height: 1, background: "rgba(220,38,38,0.3)", margin: "0 auto" }}/>
        </div>

        {phase === "pass" ? (
          <div style={{ textAlign: "center" }}>
            {playerIndex === 0 && onBack && <BackButton onBack={onBack}/>}
            <div style={{ fontSize: 20, fontWeight: 700, color: "#f5f0eb", marginBottom: 8, letterSpacing: -0.3 }}>
              {playerName}
            </div>
            <div style={{ fontSize: 14, color: "rgba(245,240,235,0.55)", marginBottom: 48, lineHeight: 1.6 }}>
              Passe le téléphone.<br/>Personne d'autre ne doit regarder.
            </div>
            <button onClick={handleReveal} style={{ ...styles.btn, ...styles.btnPrimary }}>C'est moi</button>
          </div>
        ) : (
          <div>
            {role === "Mr White" ? (
              <div style={{ textAlign: "center", opacity: wordVisible ? 1 : 0, transform: wordVisible ? "translateY(0) scale(1)" : "translateY(20px) scale(0.97)", transition: "opacity 0.7s ease, transform 0.7s cubic-bezier(0.34,1.2,0.64,1)", marginBottom: 32 }}>
                <div style={{ marginBottom: 24 }}><EyeLogo size={32}/></div>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#f5f0eb", marginBottom: 10 }}>Tu es Mr White</div>
                <div style={{ fontSize: 14, color: "rgba(245,240,235,0.55)" }}>Trompe-les tous.</div>
              </div>
            ) : (
              <div style={{ textAlign: "center", marginBottom: 32 }}>
                <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1, color: "#f5f0eb", opacity: wordVisible ? 1 : 0, filter: wordVisible ? "blur(0px)" : "blur(12px)", transform: wordVisible ? "scale(1)" : "scale(1.08)", transition: "opacity 1.2s ease, filter 1.4s ease, transform 1.4s cubic-bezier(0.25,0.46,0.45,0.94)", textShadow: wordVisible ? "0 0 30px rgba(220,38,38,0.25)" : "none", marginBottom: 16 }}>
                  {word}
                </div>
                <div style={{ width: wordVisible ? 40 : 0, height: 1, background: "rgba(220,38,38,0.4)", margin: "0 auto 16px", transition: "width 0.6s ease 0.8s" }}/>
                {definition && wordVisible && <DefinitionToggle definition={definition}/>}
              </div>
            )}
            <button onClick={handleNext} style={{ ...styles.btn, ...styles.btnSecondary }}>
              {playerIndex + 1 < totalPlayers ? "Joueur suivant" : "Tout le monde est prêt"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── GAME READY ───────────────────────────────────────────────────────────────
function GameReady({ playerNames, hasMrWhite, onVote, onMrWhiteGuess, onRestart, firstPlayer }) {
  return (
    <div style={styles.page}>
      <div style={{ width: "100%", maxWidth: 360 }}>
        <BackButton onBack={onRestart}/>
        <Dots current={4} total={4}/>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <EyeLogo size={22}/>
          <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.6, marginTop: 14, color: "#f5f0eb" }}>À vous de jouer</div>
        </div>
        <div style={{ background: "rgba(220,38,38,0.07)", border: "1.5px solid rgba(220,38,38,0.2)", borderRadius: 20, padding: "20px", textAlign: "center", marginBottom: 20 }}>
          <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)", marginBottom: 8 }}>C'est à toi de commencer</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#f5f0eb", letterSpacing: -0.8 }}>{firstPlayer}</div>
        </div>
        <div style={{ marginBottom: 24 }}>
          {["Décrivez votre mot sans le dire","Débusquez l'imposteur","Votez pour éliminer un joueur",
            hasMrWhite && "Mr White peut deviner le mot s'il est éliminé"].filter(Boolean).map((rule, i, arr) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < arr.length-1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
              <div style={{ width: 4, height: 4, borderRadius: "50%", background: "rgba(220,38,38,0.5)", flexShrink: 0 }}/>
              <div style={{ fontSize: 13, color: "rgba(245,240,235,0.65)" }}>{rule}</div>
            </div>
          ))}
        </div>
        <button onClick={onVote} style={{ ...styles.btn, ...styles.btnPrimary }}>Passer au vote</button>
        {hasMrWhite && (
          <button onClick={onMrWhiteGuess} style={{ ...styles.btn, background: "rgba(217,119,6,0.1)", border: `1.5px solid rgba(217,119,6,0.3)`, color: GOLD, fontWeight: 600, borderRadius: 16 }}>
            Mr White éliminé
          </button>
        )}
        <button onClick={onRestart} style={{ ...styles.btn, ...styles.btnSecondary }}>Nouvelle partie</button>
      </div>
    </div>
  );
}

// ─── VOTE ─────────────────────────────────────────────────────────────────────
function Vote({ playerNames, onResult }) {
  const [tour, setTour] = React.useState(1);
  const [voterIndex, setVoterIndex] = React.useState(0);
  const [votesTour1, setVotesTour1] = React.useState({});
  const [votesTour2, setVotesTour2] = React.useState({});
  const [phase, setPhase] = React.useState("pass"); // pass | voting | eliminated1 | eliminated2
  const [selected, setSelected] = React.useState(null);
  const [eliminated1, setEliminated1] = React.useState([]);

  const currentVotes = tour === 1 ? votesTour1 : votesTour2;
  const setCurrentVotes = tour === 1 ? setVotesTour1 : setVotesTour2;
  const currentVoter = playerNames[voterIndex];
  const isLastVoter = voterIndex === playerNames.length - 1;

  function getEliminated(votes) {
    const count = playerNames.reduce((acc, name) => {
      acc[name] = Object.values(votes).filter(v => v === name).length;
      return acc;
    }, {});
    const max = Math.max(...Object.values(count));
    return { count, eliminated: Object.entries(count).filter(([,v]) => v === max && max > 0).map(([n]) => n) };
  }

  function handlePass() { setPhase("voting"); }

  function handleConfirm() {
    if (!selected) return;
    const newVotes = { ...currentVotes, [currentVoter]: selected };
    setCurrentVotes(newVotes);
    setSelected(null);

    if (isLastVoter) {
      if (tour === 1) {
        const { eliminated } = getEliminated(newVotes);
        setEliminated1(eliminated);
        setPhase("eliminated1");
      } else {
        setPhase("eliminated2");
      }
    } else {
      setVoterIndex(i => i + 1);
      setPhase("pass");
    }
  }

  // After tour 1 result — show who's eliminated, no role, no points
  if (phase === "eliminated1") {
    return (
      <div style={styles.page}>
        <div style={{ width: "100%", maxWidth: 360 }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)", marginBottom: 4 }}>Tour 1</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#f5f0eb", letterSpacing: -0.3 }}>Résultat</div>
          </div>

          {/* Vote counts */}
          {[...playerNames].sort((a,b) => (getEliminated(votesTour1).count[b]||0)-(getEliminated(votesTour1).count[a]||0)).map(name => (
            <div key={name} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "12px 16px", marginBottom: 8, borderRadius: 14,
              background: eliminated1.includes(name) ? "rgba(220,38,38,0.1)" : "rgba(255,255,255,0.03)",
              border: `1.5px solid ${eliminated1.includes(name) ? "rgba(220,38,38,0.25)" : "rgba(255,255,255,0.06)"}`,
            }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: "#f5f0eb" }}>{name}</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: eliminated1.includes(name) ? RED : "rgba(245,240,235,0.4)" }}>
                {getEliminated(votesTour1).count[name]} vote{getEliminated(votesTour1).count[name] > 1 ? "s" : ""}
              </span>
            </div>
          ))}

          <div style={{ marginTop: 16, padding: "16px", borderRadius: 14, background: "rgba(220,38,38,0.08)", textAlign: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)", marginBottom: 6 }}>Éliminé du tour 1</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#f5f0eb" }}>
              {eliminated1.length === 1 ? eliminated1[0] : `Égalité — ${eliminated1.join(" & ")}`}
            </div>
          </div>

          <button onClick={() => { setTour(2); setVoterIndex(0); setPhase("pass"); }}
            style={{ ...styles.btn, ...styles.btnPrimary }}>
            Commencer le tour 2
          </button>
        </div>
      </div>
    );
  }

  // After tour 2 — show who's eliminated, no role, no points yet
  if (phase === "eliminated2") {
    const { count: count2, eliminated: elim2 } = getEliminated(votesTour2);
    const finalEliminated = elim2; // tour 2 is decisive

    return (
      <div style={styles.page}>
        <div style={{ width: "100%", maxWidth: 360 }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)", marginBottom: 4 }}>Tour 2</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#f5f0eb", letterSpacing: -0.3 }}>Résultat</div>
          </div>

          {[...playerNames].sort((a,b) => (count2[b]||0)-(count2[a]||0)).map(name => (
            <div key={name} style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "12px 16px", marginBottom: 8, borderRadius: 14,
              background: finalEliminated.includes(name) ? "rgba(220,38,38,0.1)" : "rgba(255,255,255,0.03)",
              border: `1.5px solid ${finalEliminated.includes(name) ? "rgba(220,38,38,0.25)" : "rgba(255,255,255,0.06)"}`,
            }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: "#f5f0eb" }}>{name}</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: finalEliminated.includes(name) ? RED : "rgba(245,240,235,0.4)" }}>
                {count2[name]} vote{count2[name] > 1 ? "s" : ""}
              </span>
            </div>
          ))}

          <div style={{ marginTop: 16, padding: "16px", borderRadius: 14, background: "rgba(220,38,38,0.08)", textAlign: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)", marginBottom: 6 }}>Éliminé définitif</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#f5f0eb" }}>
              {finalEliminated.length === 1 ? finalEliminated[0] : `Égalité — ${finalEliminated.join(" & ")}`}
            </div>
          </div>

          <button onClick={() => onResult(finalEliminated)}
            style={{ ...styles.btn, ...styles.btnPrimary }}>
            Voir les résultats
          </button>
        </div>
      </div>
    );
  }

  // Voting phase
  return (
    <div style={styles.page}>
      <div style={{ width: "100%", maxWidth: 360 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 12, color: "rgba(245,240,235,0.4)", marginBottom: 4 }}>
            Tour {tour} · {voterIndex + 1} sur {playerNames.length}
          </div>
          <div style={{ width: 32, height: 1, background: "rgba(220,38,38,0.3)", margin: "0 auto" }}/>
        </div>

        {phase === "pass" ? (
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#f5f0eb", marginBottom: 8 }}>{currentVoter}</div>
            <div style={{ fontSize: 14, color: "rgba(245,240,235,0.55)", marginBottom: 48, lineHeight: 1.6 }}>
              Passe le téléphone.<br/>Personne ne doit voir ton vote.
            </div>
            <button onClick={handlePass} style={{ ...styles.btn, ...styles.btnPrimary }}>C'est moi</button>
          </div>
        ) : (
          <div>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#f5f0eb", marginBottom: 4 }}>{currentVoter}</div>
              <div style={{ fontSize: 13, color: "rgba(245,240,235,0.55)" }}>Qui veux-tu éliminer ?</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
              {playerNames.filter(n => n !== currentVoter).map(target => (
                <button key={target} onClick={() => setSelected(target)} style={{
                  padding: "14px 18px", borderRadius: 14,
                  border: `1.5px solid ${selected === target ? RED : "rgba(255,255,255,0.07)"}`,
                  background: selected === target ? "rgba(220,38,38,0.15)" : "rgba(255,255,255,0.03)",
                  color: "#f5f0eb", fontSize: 15, fontWeight: 600,
                  cursor: "pointer", textAlign: "left",
                  fontFamily: "-apple-system, sans-serif",
                  transition: "all 0.15s ease",
                }}>{target}</button>
              ))}
            </div>
            <button onClick={handleConfirm} disabled={!selected}
              style={{ ...styles.btn, ...styles.btnPrimary, opacity: selected ? 1 : 0.35 }}>
              {isLastVoter && tour === 2 ? "Voir le résultat" : "Confirmer"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MR WHITE GUESS ───────────────────────────────────────────────────────────
function MrWhiteGuess({ playerIndex, totalMrWhites, civilWord, playerName, onNext, onFinish, onBonusPoint }) {
  const [guess, setGuess] = React.useState("");
  const [revealed, setRevealed] = React.useState(false);
  const won = guess.trim().toLowerCase() === civilWord.toLowerCase();

  React.useEffect(() => { setGuess(""); setRevealed(false); }, [playerIndex]);

  function handleReveal() {
    setRevealed(true);
    if (guess.trim().toLowerCase() === civilWord.toLowerCase()) {
      onBonusPoint && onBonusPoint(playerName);
    }
  }

  return (
    <div style={styles.page}>
      <div style={{ width: "100%", maxWidth: 360 }}>
        <Dots current={3} total={4}/>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#f5f0eb", marginBottom: 8 }}>
            {playerName}{totalMrWhites > 1 ? ` — Mr White #${playerIndex+1}` : ""}
          </div>
          <div style={{ fontSize: 13, color: "rgba(245,240,235,0.55)", lineHeight: 1.6 }}>
            Tu as été éliminé.<br/>Quel mot avaient les Civils ?
          </div>
        </div>
        {!revealed ? (
          <>
            <input value={guess} onChange={e => setGuess(e.target.value)}
              onKeyDown={e => e.key==="Enter" && guess.trim() && handleReveal()}
              placeholder="Ton mot" autoFocus
              style={{ width: "100%", padding: "18px 20px", borderRadius: 16, border: `1.5px solid ${guess ? RED : "rgba(255,255,255,0.08)"}`, background: "rgba(255,255,255,0.04)", color: "#f5f0eb", fontSize: 22, fontWeight: 600, fontFamily: "-apple-system, sans-serif", textAlign: "center", boxSizing: "border-box", outline: "none", letterSpacing: -0.4, transition: "border-color 0.2s ease" }}
            />
            <button onClick={() => guess.trim() && handleReveal()}
              style={{ ...styles.btn, ...styles.btnPrimary, opacity: guess.trim() ? 1 : 0.35, marginTop: 12 }}>
              Valider
            </button>
          </>
        ) : (
          <div style={{ textAlign: "center" }}>
            <div style={{ background: won ? "rgba(34,197,94,0.08)" : "rgba(220,38,38,0.06)", border: `1.5px solid ${won ? "rgba(34,197,94,0.25)" : "rgba(220,38,38,0.2)"}`, borderRadius: 20, padding: "32px 24px", marginBottom: 20 }}>
              <div style={{ fontSize: 48, marginBottom: 16, color: won ? "#4ade80" : "rgba(245,240,235,0.5)", fontWeight: 700 }}>{won ? "✓" : "✗"}</div>
              <div style={{ fontSize: 17, fontWeight: 700, color: won ? "#4ade80" : "rgba(245,240,235,0.55)", marginBottom: 20 }}>
                {won ? "Bonne réponse" : "Mauvaise réponse"}
              </div>
              {won && <div style={{ fontSize: 13, color: "#4ade80", marginBottom: 12, fontWeight: 600 }}>+1 point bonus</div>}
              <div style={{ fontSize: 13, color: "rgba(245,240,235,0.55)", marginBottom: 6 }}>
                Ta réponse · <span style={{ color: "#f5f0eb", fontWeight: 600 }}>{guess}</span>
              </div>
              <div style={{ fontSize: 13, color: "rgba(245,240,235,0.55)" }}>
                Le mot · <span style={{ color: won ? "#4ade80" : GOLD, fontWeight: 600 }}>{civilWord}</span>
              </div>
            </div>
            <button onClick={playerIndex+1 < totalMrWhites ? onNext : onFinish}
              style={{ ...styles.btn, ...(won ? styles.btnGold : styles.btnPrimary) }}>
              {playerIndex+1 < totalMrWhites ? "Mr White suivant" : "Voir les scores"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SCOREBOARD ───────────────────────────────────────────────────────────────
function Scoreboard({ scores, roundPoints, playerNames, roles, round, totalRounds, onNext, onFinish }) {
  const isLast = round >= totalRounds;

  const roleLabel = (role) => {
    if (role === "Undercover") return { label: "Undercover", color: RED };
    if (role === "Mr White") return { label: "Mr White", color: GOLD };
    return { label: "Civil", color: "rgba(245,240,235,0.5)" };
  };

  return (
    <div style={styles.page}>
      <div style={{ width: "100%", maxWidth: 360 }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <EyeLogo size={20}/>
          <div style={{ fontSize: 20, fontWeight: 700, color: "#f5f0eb", marginTop: 12, letterSpacing: -0.3 }}>
            {isLast ? "Classement final" : `Manche ${round} / ${totalRounds}`}
          </div>
          <div style={{ fontSize: 11, color: "rgba(245,240,235,0.35)", marginTop: 6 }}>
            Civils gagnent +1 · Imposteurs gagnent +2 · Mr White devine +1 bonus
          </div>
        </div>

        {/* Table header */}
        <div style={{ display: "flex", padding: "8px 14px", marginBottom: 6 }}>
          <div style={{ flex: 2, fontSize: 10, fontWeight: 700, letterSpacing: 0.5, color: "rgba(220,38,38,0.5)", textTransform: "uppercase" }}>Joueur</div>
          <div style={{ flex: 1.5, fontSize: 10, fontWeight: 700, letterSpacing: 0.5, color: "rgba(220,38,38,0.5)", textTransform: "uppercase" }}>Rôle</div>
          <div style={{ width: 40, fontSize: 10, fontWeight: 700, letterSpacing: 0.5, color: "rgba(220,38,38,0.5)", textTransform: "uppercase", textAlign: "center" }}>+Pts</div>
          <div style={{ width: 48, fontSize: 10, fontWeight: 700, letterSpacing: 0.5, color: "rgba(220,38,38,0.5)", textTransform: "uppercase", textAlign: "right" }}>Total</div>
        </div>

        {/* Rows sorted by total */}
        {[...playerNames]
          .sort((a, b) => (scores[b] || 0) - (scores[a] || 0))
          .map((name, i) => {
            const roleIdx = playerNames.indexOf(name);
            const role = roles[roleIdx];
            const { label, color } = roleLabel(role);
            const pts = roundPoints[name] || 0;
            const total = scores[name] || 0;
            const isFirst = i === 0;

            return (
              <div key={name} style={{
                display: "flex", alignItems: "center",
                padding: "13px 14px", marginBottom: 6, borderRadius: 14,
                background: isFirst ? "rgba(217,119,6,0.1)" : "rgba(255,255,255,0.03)",
                border: `1.5px solid ${isFirst ? "rgba(217,119,6,0.25)" : "rgba(255,255,255,0.06)"}`,
              }}>
                <div style={{ flex: 2, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 13, color: isFirst ? GOLD : "rgba(245,240,235,0.3)", fontWeight: 700, width: 16 }}>{i + 1}</span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: "#f5f0eb" }}>{name}</span>
                </div>
                <div style={{ flex: 1.5 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color, padding: "3px 8px", borderRadius: 6, background: `${color}18` }}>
                    {label}
                  </span>
                </div>
                <div style={{ width: 40, textAlign: "center" }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: pts > 0 ? "#4ade80" : "rgba(245,240,235,0.25)" }}>
                    {pts > 0 ? `+${pts}` : "0"}
                  </span>
                </div>
                <div style={{ width: 48, textAlign: "right" }}>
                  <span style={{ fontSize: 16, fontWeight: 800, color: isFirst ? GOLD : "rgba(245,240,235,0.7)" }}>
                    {total}
                  </span>
                </div>
              </div>
            );
          })}

        <button onClick={isLast ? onFinish : onNext}
          style={{ ...styles.btn, ...(isLast ? styles.btnGold : styles.btnPrimary), marginTop: 20 }}>
          {isLast ? "Nouvelle partie" : "Manche suivante"}
        </button>
        {!isLast && (
          <button onClick={onFinish} style={{ ...styles.btn, ...styles.btnSecondary }}>
            Terminer
          </button>
        )}
      </div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = React.useState("splash");
  const [playerNames, setPlayerNames] = React.useState([]);
  const [pendingConfig, setPendingConfig] = React.useState(null);
  const [gameState, setGameState] = React.useState(null);
  const [revealIndex, setRevealIndex] = React.useState(0);
  const [mrwhiteIndex, setMrwhiteIndex] = React.useState(0);
  const [scores, setScores] = React.useState({});       // cumulative
  const [roundPoints, setRoundPoints] = React.useState({}); // this round only
  const [round, setRound] = React.useState(1);
  const TOTAL_ROUNDS = 5;

  function launchGame(pc, diff, u, w, rand, names) {
    let undercovers = u, mrwhites = w;
    if (rand) { const r = randomRoles(pc); undercovers = r.undercovers; mrwhites = r.mrwhites; }
    const roles = assignRoles(pc, undercovers, mrwhites);
    const [word1, word2, def1, def2] = pickPair(diff);
    const words = roles.map(r => r==="Mr White" ? null : r==="Undercover" ? word2 : word1);
    const defs = roles.map(r => r==="Mr White" ? null : r==="Undercover" ? (def2||"") : (def1||""));
    const firstPlayer = names[randInt(pc)];
    setGameState({ roles, words, defs, playerCount: pc, civilWord: word1, firstPlayer, playerNames: names, diff, u, w, rand });
    setRoundPoints({});
    setRevealIndex(0);
    setMrwhiteIndex(0);
    setScreen("reveal");
  }

  function handleStart(pc, diff, u, w, rand) {
    setPendingConfig({ newCount: pc, diff, u, w, rand });
    setScreen("names");
  }

  function handleNamesConfirmed(names) {
    setPlayerNames(names);
    if (pendingConfig) {
      const { newCount, diff, u, w, rand } = pendingConfig;
      setPendingConfig(null);
      launchGame(newCount, diff, u, w, rand, names);
    } else {
      setScreen("setup");
    }
  }

  function handleVoteResult(eliminated) {
    const newRound = {};
    const newScores = { ...scores };
    const impostorNames = gameState.playerNames.filter((_, i) => gameState.roles[i] !== "Civil");
    const civilNames = gameState.playerNames.filter((_, i) => gameState.roles[i] === "Civil");
    const impostorEliminated = eliminated.some(name => impostorNames.includes(name));

    if (impostorEliminated) {
      civilNames.forEach(n => { newRound[n] = (newRound[n] || 0) + 1; newScores[n] = (newScores[n] || 0) + 1; });
    } else {
      impostorNames.forEach(n => { newRound[n] = (newRound[n] || 0) + 2; newScores[n] = (newScores[n] || 0) + 2; });
    }

    setRoundPoints(newRound);
    setScores(newScores);

    const totalMrWhites = gameState.roles.filter(r => r === "Mr White").length;
    if (totalMrWhites > 0) {
      setMrwhiteIndex(0);
      setScreen("mrwhite");
    } else {
      setScreen("scoreboard");
    }
  }

  function handleBonusPoint(name) {
    setRoundPoints(rp => ({ ...rp, [name]: (rp[name] || 0) + 1 }));
    setScores(s => ({ ...s, [name]: (s[name] || 0) + 1 }));
  }

  function nextRound() {
    setRound(r => r + 1);
    launchGame(gameState.playerCount, gameState.diff, gameState.u, gameState.w, gameState.rand, gameState.playerNames);
  }

  function resetGame() {
    setScores({});
    setRoundPoints({});
    setRound(1);
    setScreen("setup");
  }

  const totalMrWhites = gameState ? gameState.roles.filter(r => r === "Mr White").length : 0;
  const mrWhiteNames = gameState ? gameState.playerNames.filter((_, i) => gameState.roles[i] === "Mr White") : [];

  if (screen === "splash") return <Splash onDone={() => setScreen("setup")}/>;

  if (screen === "names") return (
    <NamesSetup
      playerCount={pendingConfig ? pendingConfig.newCount : (playerNames.length || 5)}
      savedNames={pendingConfig && pendingConfig.newCount !== playerNames.length ? [] : playerNames}
      onDone={handleNamesConfirmed}
    />
  );

  if (screen === "setup") return (
    <Setup playerNames={playerNames} onStart={handleStart}/>
  );

  if (screen === "reveal") return (
    <Reveal
      playerIndex={revealIndex}
      totalPlayers={gameState.playerCount}
      role={gameState.roles[revealIndex]}
      word={gameState.words[revealIndex]}
      definition={gameState.defs[revealIndex]}
      playerName={gameState.playerNames[revealIndex]}
      onNext={() => revealIndex+1 < gameState.playerCount ? setRevealIndex(i=>i+1) : setScreen("ready")}
      onBack={() => setScreen("setup")}
    />
  );

  if (screen === "ready") return (
    <GameReady
      playerNames={gameState.playerNames}
      hasMrWhite={totalMrWhites > 0}
      onVote={() => setScreen("vote")}
      onMrWhiteGuess={() => { setMrwhiteIndex(0); setScreen("mrwhite"); }}
      onRestart={resetGame}
      firstPlayer={gameState.firstPlayer}
    />
  );

  if (screen === "vote") return (
    <Vote playerNames={gameState.playerNames} onResult={handleVoteResult}/>
  );

  if (screen === "mrwhite") return (
    <MrWhiteGuess
      playerIndex={mrwhiteIndex}
      totalMrWhites={totalMrWhites}
      civilWord={gameState.civilWord}
      playerName={mrWhiteNames[mrwhiteIndex] || "Mr White"}
      onBonusPoint={handleBonusPoint}
      onNext={() => setMrwhiteIndex(i=>i+1)}
      onFinish={() => setScreen("scoreboard")}
    />
  );

  if (screen === "scoreboard") return (
    <Scoreboard
      scores={scores}
      roundPoints={roundPoints}
      playerNames={gameState.playerNames}
      roles={gameState.roles}
      round={round}
      totalRounds={TOTAL_ROUNDS}
      onNext={nextRound}
      onFinish={resetGame}
    />
  );

  return null;
}
