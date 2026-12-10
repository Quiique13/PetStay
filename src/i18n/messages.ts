// Each entry contains English, French, and Spanish, in that order.
// Portuguese source messages are also the translation keys.
import { authMessages } from "./auth-messages.ts";
import { appearanceMessages } from "./appearance-messages.ts";
import { photoMessages } from "./photo-messages.ts";
import { cloudMessages } from "./cloud-messages.ts";

export const messages = {
  "Informação legal": [
    "Legal information",
    "Informations légales",
    "Información legal",
  ],
  "Sobre o PetStay": [
    "About PetStay",
    "À propos de PetStay",
    "Acerca de PetStay",
  ],
  Privacidade: ["Privacy", "Confidentialité", "Privacidad"],
  "Termos de utilização": [
    "Terms of use",
    "Conditions d’utilisation",
    "Condiciones de uso",
  ],
  "Cookies e armazenamento": [
    "Cookies and storage",
    "Cookies et stockage",
    "Cookies y almacenamiento",
  ],
  "Direitos e pedidos": [
    "Rights and requests",
    "Droits et demandes",
    "Derechos y solicitudes",
  ],
  "O Google partilha o seu email e perfil básico para iniciar sessão. Não pedimos acesso ao Gmail ou Google Drive. Consulte a informação de privacidade antes de continuar.":
    [
      "Google shares your email and basic profile to sign in. We do not request Gmail or Google Drive access. Read the privacy information before continuing.",
      "Google partage votre email et votre profil de base pour vous connecter. Nous ne demandons pas d’accès à Gmail ou Google Drive. Consultez les informations de confidentialité avant de continuer.",
      "Google comparte tu email y perfil básico para iniciar sesión. No solicitamos acceso a Gmail o Google Drive. Consulta la información de privacidad antes de continuar.",
    ],
  "Cancelar reserva": [
    "Cancel reservation",
    "Annuler la réservation",
    "Cancelar reserva",
  ],
  "Cancelar reserva de {name}": [
    "Cancel reservation for {name}",
    "Annuler la réservation de {name}",
    "Cancelar reserva de {name}",
  ],
  "Cancelar a reserva de {name} ({start} a {end})? A reserva será removida.": [
    "Cancel the reservation for {name} ({start} to {end})? The reservation will be removed.",
    "Annuler la réservation de {name} ({start} au {end}) ? La réservation sera supprimée.",
    "¿Cancelar la reserva de {name} ({start} a {end})? La reserva se eliminará.",
  ],
  ...authMessages,
  ...appearanceMessages,
  ...photoMessages,
  ...cloudMessages,
  Lavanda: ["Lavender", "Lavande", "Lavanda"],
  Âmbar: ["Amber", "Ambre", "Ámbar"],
  Ardósia: ["Slate", "Ardoise", "Pizarra"],
  Contraste: ["Contrast", "Contraste", "Contraste"],
  Normal: ["Normal", "Normal", "Normal"],
  Reforçado: ["Enhanced", "Renforcé", "Reforzado"],
  Máximo: ["Maximum", "Maximum", "Máximo"],
  "Aumente o contraste do texto, das superfícies e dos contornos.": [
    "Increase contrast for text, surfaces and borders.",
    "Augmentez le contraste du texte, des surfaces et des contours.",
    "Aumente el contraste del texto, las superficies y los bordes.",
  ],
  "Tamanho do texto": ["Text size", "Taille du texte", "Tamaño del texto"],
  Padrão: ["Default", "Par défaut", "Predeterminado"],
  Grande: ["Large", "Grand", "Grande"],
  "Muito grande": ["Extra large", "Très grand", "Muy grande"],
  "Filtrar por tutor": [
    "Filter by owner",
    "Filtrer par propriétaire",
    "Filtrar por tutor",
  ],
  "Todos os tutores": [
    "All owners",
    "Tous les propriétaires",
    "Todos los tutores",
  ],
  "Sobre o seu patudo": [
    "About your dog",
    "À propos de votre chien",
    "Sobre su perro",
  ],
  "Estado do hóspede": [
    "Guest status",
    "Statut du pensionnaire",
    "Estado del huésped",
  ],
  "Uma fotografia para reconhecer o seu patudo.": [
    "A photo to recognise your furry friend.",
    "Une photo pour reconnaître votre compagnon.",
    "Una foto para reconocer a su amigo peludo.",
  ],
  "Alterar fotografia": ["Change photo", "Changer la photo", "Cambiar foto"],
  "Adicionar fotografia": ["Add photo", "Ajouter une photo", "Añadir foto"],
  Falecido: ["Deceased", "Décédé", "Fallecido"],
  "Os hóspedes falecidos deixam de aparecer nos aniversários e nos alertas. Os registos são mantidos.":
    [
      "Deceased guests no longer appear in birthdays or alerts. Their records are kept.",
      "Les pensionnaires décédés ne figurent plus dans les anniversaires ni les alertes. Leurs dossiers sont conservés.",
      "Los huéspedes fallecidos dejan de aparecer en cumpleaños y alertas. Sus registros se conservan.",
    ],
  "Alertas de aniversário": [
    "Birthday alerts",
    "Alertes d’anniversaire",
    "Alertas de cumpleaños",
  ],
  "Hoje: {name} faz {age} anos!": [
    "Today: {name} turns {age}!",
    "Aujourd’hui : {name} fête ses {age} ans !",
    "¡Hoy: {name} cumple {age} años!",
  ],
  "Amanhã: {name} faz {age} anos!": [
    "Tomorrow: {name} turns {age}!",
    "Demain : {name} fête ses {age} ans !",
    "¡Mañana: {name} cumple {age} años!",
  ],
  "Sem aniversários hoje ou amanhã.": [
    "No birthdays today or tomorrow.",
    "Aucun anniversaire aujourd’hui ou demain.",
    "Sin cumpleaños hoy ni mañana.",
  ],
  "Os alertas aparecem um dia antes e no dia do aniversário, quando o PetStay está aberto.":
    [
      "Alerts appear one day before and on the birthday while PetStay is open.",
      "Les alertes apparaissent la veille et le jour de l’anniversaire lorsque PetStay est ouvert.",
      "Las alertas aparecen un día antes y el día del cumpleaños cuando PetStay está abierto.",
    ],
  "Preço personalizado por noite/dia (€)": [
    "Custom price per night/day (€)",
    "Prix personnalisé par nuit/jour (€)",
    "Precio personalizado por noche/día (€)",
  ],
  "Desconto (%)": ["Discount (%)", "Réduction (%)", "Descuento (%)"],
  "Esta reserva mantém o preço total personalizado anterior. Selecione um preço diário para alterar a forma de cálculo.":
    [
      "This booking retains its previous custom total. Select a daily price to change how it is calculated.",
      "Cette réservation conserve son ancien total personnalisé. Choisissez un tarif journalier pour changer le calcul.",
      "Esta reserva conserva su total personalizado anterior. Seleccione un precio diario para cambiar el cálculo.",
    ],
  "Hotel: preço × noites. Creche: preço por dia. Em branco, usa os preços definidos. O suplemento opcional é adicionado antes do desconto.":
    [
      "Boarding: price × nights. Daycare: price per day. Leave blank for configured prices. The optional surcharge is added before the discount.",
      "Hôtel : prix × nuits. Garderie : prix par jour. Laissez vide pour les tarifs définis. Le supplément facultatif est ajouté avant la réduction.",
      "Hotel: precio × noches. Guardería: precio por día. Vacío usa los precios definidos. El suplemento opcional se añade antes del descuento.",
    ],
  "O desconto aplica-se ao total da reserva, incluindo suplementos, e é arredondado aos cêntimos.":
    [
      "The discount applies to the booking total, including surcharges, rounded to cents.",
      "La réduction s’applique au total, suppléments compris, arrondi aux centimes.",
      "El descuento se aplica al total, incluidos suplementos, redondeado a céntimos.",
    ],
  "Sem reservas neste mês.": [
    "No bookings this month.",
    "Aucune réservation ce mois-ci.",
    "Sin reservas este mes.",
  ],
  "Lista de hóspedes": [
    "Guest list",
    "Liste des pensionnaires",
    "Lista de huéspedes",
  ],
  "Vista dos hóspedes": [
    "Guest view",
    "Vue des pensionnaires",
    "Vista de huéspedes",
  ],
  Aniversários: ["Birthdays", "Anniversaires", "Cumpleaños"],
  "Calendário de aniversários": [
    "Birthday calendar",
    "Calendrier des anniversaires",
    "Calendario de cumpleaños",
  ],
  "Um dia especial para cada patudo.": [
    "A special day for every furry friend.",
    "Un jour spécial pour chaque compagnon.",
    "Un día especial para cada amigo peludo.",
  ],
  "Este mês": ["This month", "Ce mois-ci", "Este mes"],
  "Aniversários este mês: {count}": [
    "Birthdays this month: {count}",
    "Anniversaires ce mois-ci : {count}",
    "Cumpleaños este mes: {count}",
  ],
  "Faz {age} anos": ["Turns {age}", "Fête ses {age} ans", "Cumple {age} años"],
  "Sem aniversários neste mês.": [
    "No birthdays this month.",
    "Aucun anniversaire ce mois-ci.",
    "Sin cumpleaños este mes.",
  ],
  "Hóspedes sem data de nascimento: {count}. Edite o hóspede para adicionar o aniversário.":
    [
      "Guests without birthdays: {count}. Edit the guest to add their birthday.",
      "Pensionnaires sans date de naissance : {count}. Modifiez le pensionnaire pour ajouter son anniversaire.",
      "Huéspedes sin fecha de nacimiento: {count}. Edite el huésped para añadir su cumpleaños.",
    ],
  "Os aniversários de 29 de fevereiro aparecem a 28 nos anos não bissextos.": [
    "February 29 birthdays appear on the 28th in non-leap years.",
    "Les anniversaires du 29 février apparaissent le 28 les années non bissextiles.",
    "Los cumpleaños del 29 de febrero aparecen el 28 en años no bisiestos.",
  ],
  "Editar reserva": [
    "Edit booking",
    "Modifier la réservation",
    "Editar reserva",
  ],
  "Editar reserva de {name}": [
    "Edit booking for {name}",
    "Modifier la réservation de {name}",
    "Editar reserva de {name}",
  ],
  "Guardar reserva": [
    "Save booking",
    "Enregistrer la réservation",
    "Guardar reserva",
  ],
  "Preço da reserva": [
    "Booking price",
    "Prix de la réservation",
    "Precio de la reserva",
  ],
  "Automático — usar preços definidos": [
    "Automatic — use configured prices",
    "Automatique — utiliser les tarifs définis",
    "Automático — usar precios definidos",
  ],
  "Definir preço personalizado": [
    "Set a custom price",
    "Définir un prix personnalisé",
    "Definir precio personalizado",
  ],
  "Voltar ao preço automático": [
    "Return to automatic pricing",
    "Revenir au prix automatique",
    "Volver al precio automático",
  ],
  "Deixe em branco para usar os preços definidos. O valor 0 significa uma reserva gratuita.":
    [
      "Leave blank to use configured prices. A value of 0 means a free booking.",
      "Laissez vide pour utiliser les tarifs définis. La valeur 0 signifie une réservation gratuite.",
      "Deje vacío para usar los precios definidos. El valor 0 significa una reserva gratuita.",
    ],
  Cliente: ["Client", "Client", "Cliente"],
  "Novo cliente": ["New client", "Nouveau client", "Nuevo cliente"],
  "{count} cães": ["Dogs: {count}", "Chiens : {count}", "Perros: {count}"],
  "Adicionar cão a este cliente": [
    "Add dog to this client",
    "Ajouter un chien à ce client",
    "Añadir perro a este cliente",
  ],
  "Um cliente pode ter vários cães. Selecione o cliente para associar mais um cão.":
    [
      "A client can have several dogs. Select the client to link another dog.",
      "Un client peut avoir plusieurs chiens. Sélectionnez le client pour associer un autre chien.",
      "Un cliente puede tener varios perros. Seleccione el cliente para asociar otro perro.",
    ],
  "Data de nascimento (dia/mês/ano)": [
    "Birthday (day/month/year)",
    "Date de naissance (jour/mois/année)",
    "Fecha de nacimiento (día/mes/año)",
  ],
  "Cachorro: menos de 1 ano · Adulto: 1–7 anos · Sénior: 8 ou mais anos. A faixa muda no dia de aniversário; 29 de fevereiro usa 28 de fevereiro nos anos não bissextos.":
    [
      "Puppy: under 1 year · Adult: 1–7 years · Senior: 8+ years. Groups change on birthdays; February 29 uses February 28 in non-leap years.",
      "Chiot : moins de 1 an · Adulte : 1–7 ans · Senior : 8 ans ou plus. La tranche change à l’anniversaire ; le 29 février utilise le 28 février les années non bissextiles.",
      "Cachorro: menos de 1 año · Adulto: 1–7 años · Sénior: 8 años o más. La franja cambia el día del cumpleaños; el 29 de febrero usa el 28 en años no bisiestos.",
    ],
  "Idade: {years} anos e {months} meses · {group}": [
    "Age: {years} years and {months} months · {group}",
    "Âge : {years} ans et {months} mois · {group}",
    "Edad: {years} años y {months} meses · {group}",
  ],
  "A faixa etária é calculada automaticamente a partir do nascimento.": [
    "The age group is calculated automatically from birth.",
    "La tranche d’âge est calculée automatiquement à partir de la naissance.",
    "La franja de edad se calcula automáticamente a partir del nacimiento.",
  ],
  "Época de Natal": [
    "Christmas season",
    "Saison de Noël",
    "Temporada de Navidad",
  ],
  "Época alta": ["High season", "Haute saison", "Temporada alta"],
  "Nos dias de Natal, o preço de Natal tem prioridade sobre o preço de época alta.":
    [
      "On Christmas dates, the Christmas rate takes priority over the high-season rate.",
      "Aux dates de Noël, le tarif de Noël est prioritaire sur le tarif de haute saison.",
      "En las fechas de Navidad, la tarifa de Navidad tiene prioridad sobre la de temporada alta.",
    ],
  "Época de Natal (€)": [
    "Christmas season (€)",
    "Saison de Noël (€)",
    "Temporada de Navidad (€)",
  ],
  "Preço de {age} — época de Natal": [
    "{age} price — Christmas season",
    "Prix {age} — saison de Noël",
    "Precio de {age} — temporada de Navidad",
  ],
  "Fotografia do hóspede": [
    "Guest photo",
    "Photo du pensionnaire",
    "Foto del huésped",
  ],
  "Notas sobre o hóspede (opcional)": ["Pet notes (optional)", "Informations complémentaires (facultatif)", "Notas sobre la mascota (opcional)"],
  Castrado: ["Neutered", "Castré", "Castrado"],
  "Não castrado": ["Not neutered", "Non castré", "No castrado"],
  "Castração por indicar": [
    "Neuter status unknown",
    "Castration non renseignée",
    "Castración sin indicar",
  ],
  "Editar hóspede": [
    "Edit guest",
    "Modifier le pensionnaire",
    "Editar huésped",
  ],
  "Por indicar": ["Not specified", "Non renseigné", "Sin indicar"],
  Sim: ["Yes", "Oui", "Sí"],
  Não: ["No", "Non", "No"],
  "Preço total personalizado (€)": [
    "Custom total price (€)",
    "Prix total personnalisé (€)",
    "Precio total personalizado (€)",
  ],
  "Usar cálculo automático": [
    "Use automatic calculation",
    "Utiliser le calcul automatique",
    "Usar cálculo automático",
  ],
  "Aplicar +2 € por noite/dia se não for castrado": [
    "Apply +€2 per night/day if not neutered",
    "Ajouter 2 € par nuit/jour si non castré",
    "Aplicar +2 € por noche/día si no está castrado",
  ],
  "O preço personalizado substitui o total calculado, incluindo suplementos.": [
    "The custom price replaces the calculated total, including surcharges.",
    "Le prix personnalisé remplace le total calculé, suppléments compris.",
    "El precio personalizado sustituye el total calculado, incluidos los suplementos.",
  ],
  "Escolha os dias de época de Natal": [
    "Choose Christmas season dates",
    "Choisissez les dates de Noël",
    "Elija las fechas de Navidad",
  ],
  "Sem períodos definidos para esta época.": [
    "No periods set for this season.",
    "Aucune période définie pour cette saison.",
    "Sin períodos definidos para esta temporada.",
  ],
  "Adicionar período de Natal": [
    "Add Christmas period",
    "Ajouter une période de Noël",
    "Añadir período de Navidad",
  ],
  "PNG, JPG ou WebP · até 20 MB · opcional": [
    "PNG, JPG or WebP · up to 20 MB · optional",
    "PNG, JPG ou WebP · jusqu’à 20 Mo · facultatif",
    "PNG, JPG o WebP · hasta 20 MB · opcional",
  ],
  "Defina os preços por idade, creche e dias de época alta.": [
    "Set prices by age, daycare rates, and high-season days.",
    "Définissez les tarifs par âge, les tarifs de garderie et les jours de haute saison.",
    "Define los precios por edad, las tarifas de guardería y los días de temporada alta.",
  ],
  "Escolha os dias de época alta": [
    "Choose high-season days",
    "Choisissez les jours de haute saison",
    "Elige los días de temporada alta",
  ],
  "Os períodos repetem-se todos os anos e incluem o primeiro e o último dia. Os restantes dias usam os preços de época baixa. As alterações são guardadas automaticamente.":
    [
      "Periods repeat every year and include the first and last day. Other days use low-season prices. Changes are saved automatically.",
      "Les périodes se répètent chaque année et incluent le premier et le dernier jour. Les autres jours utilisent les tarifs de basse saison. Les modifications sont enregistrées automatiquement.",
      "Los períodos se repiten cada año e incluyen el primer y el último día. Los demás días usan precios de temporada baja. Los cambios se guardan automáticamente.",
    ],
  "Se o fim for anterior ao início, o período termina no ano seguinte.": [
    "If the end is before the start, the period ends the following year.",
    "Si la fin précède le début, la période se termine l’année suivante.",
    "Si el fin es anterior al inicio, el período termina el año siguiente.",
  ],
  "Período {number}": [
    "Period {number}",
    "Période {number}",
    "Período {number}",
  ],
  Desde: ["From", "Du", "Desde"],
  Até: ["Through", "Au", "Hasta"],
  "Dia de início do período {number}": [
    "Start day for period {number}",
    "Jour de début de la période {number}",
    "Día de inicio del período {number}",
  ],
  "Dia de fim do período {number}": [
    "End day for period {number}",
    "Jour de fin de la période {number}",
    "Día de fin del período {number}",
  ],
  "Mês de início do período {number}": [
    "Start month for period {number}",
    "Mois de début de la période {number}",
    "Mes de inicio del período {number}",
  ],
  "Mês de fim do período {number}": [
    "End month for period {number}",
    "Mois de fin de la période {number}",
    "Mes de fin del período {number}",
  ],
  "Remover período {number}": [
    "Remove period {number}",
    "Supprimer la période {number}",
    "Eliminar período {number}",
  ],
  "Sem períodos de época alta. Todos os dias usam os preços de época baixa.": [
    "No high-season periods. All days use low-season prices.",
    "Aucune période de haute saison. Tous les jours utilisent les tarifs de basse saison.",
    "No hay períodos de temporada alta. Todos los días usan precios de temporada baja.",
  ],
  "Adicionar período de época alta": [
    "Add high-season period",
    "Ajouter une période de haute saison",
    "Añadir período de temporada alta",
  ],
  Idioma: ["Language", "Langue", "Idioma"],
  "Idioma da aplicação": [
    "App language",
    "Langue de l’application",
    "Idioma de la aplicación",
  ],
  "Escolha o idioma em que prefere usar o PetStay.": [
    "Choose your preferred language for PetStay.",
    "Choisissez votre langue préférée pour PetStay.",
    "Elige el idioma en el que prefieres usar PetStay.",
  ],
  "O idioma é aplicado e guardado automaticamente neste dispositivo.": [
    "Your language is applied and saved automatically on this device.",
    "La langue est appliquée et enregistrée automatiquement sur cet appareil.",
    "El idioma se aplica y se guarda automáticamente en este dispositivo.",
  ],
  "O idioma foi aplicado, mas não foi possível guardá-lo neste dispositivo.": [
    "The language was applied but could not be saved on this device.",
    "La langue a été appliquée, mais n’a pas pu être enregistrée sur cet appareil.",
    "El idioma se ha aplicado, pero no se ha podido guardar en este dispositivo.",
  ],
  "Visão geral": ["Overview", "Vue d’ensemble", "Resumen"],
  Reservas: ["Bookings", "Réservations", "Reservas"],
  "Hóspedes e tutores": [
    "Guests & owners",
    "Pensionnaires et propriétaires",
    "Huéspedes y tutores",
  ],
  Pagamentos: ["Payments", "Paiements", "Pagos"],
  "Preços e épocas": [
    "Pricing & seasons",
    "Tarifs et saisons",
    "Precios y temporadas",
  ],
  Definições: ["Settings", "Paramètres", "Ajustes"],
  Início: ["Home", "Accueil", "Inicio"],
  Hóspedes: ["Guests", "Pensionnaires", "Huéspedes"],
  Preços: ["Pricing", "Tarifs", "Precios"],
  Ajustes: ["Settings", "Réglages", "Ajustes"],
  Cachorro: ["Puppy", "Chiot", "Cachorro"],
  Adulto: ["Adult", "Adulte", "Adulto"],
  Sénior: ["Senior", "Senior", "Sénior"],
  Hotel: ["Boarding", "Pension", "Alojamiento"],
  Creche: ["Daycare", "Garderie", "Guardería"],
  hotel: ["hotel", "hôtel", "hotel"],
  "Bulldog francês": [
    "French Bulldog",
    "Bouledogue français",
    "Bulldog francés",
  ],
  "Conta e hotel": ["Account & hotel", "Compte et hôtel", "Cuenta y hotel"],
  "Os seus dados e a identidade do seu hotel.": [
    "Your details and your hotel’s identity.",
    "Vos coordonnées et l’identité de votre hôtel.",
    "Tus datos y la identidad de tu hotel.",
  ],
  "Guardar perfil": ["Save profile", "Enregistrer le profil", "Guardar perfil"],
  "Perfil guardado neste dispositivo.": [
    "Profile saved on this device.",
    "Profil enregistré sur cet appareil.",
    "Perfil guardado en este dispositivo.",
  ],
  "Ecrã e aparência": [
    "Display & appearance",
    "Affichage et apparence",
    "Pantalla y apariencia",
  ],
  "Um espaço de trabalho à sua medida.": [
    "A workspace that feels like yours.",
    "Un espace de travail à votre image.",
    "Un espacio de trabajo a tu medida.",
  ],
  "Modo de apresentação": [
    "Display mode",
    "Mode d’affichage",
    "Modo de visualización",
  ],
  Claro: ["Light", "Clair", "Claro"],
  Escuro: ["Dark", "Sombre", "Oscuro"],
  Sistema: ["System", "Système", "Sistema"],
  "O modo Sistema acompanha a aparência do seu dispositivo.": [
    "System mode follows your device’s appearance.",
    "Le mode Système suit l’apparence de votre appareil.",
    "El modo Sistema sigue la apariencia de tu dispositivo.",
  ],
  "Esquema de cores": [
    "Colour scheme",
    "Palette de couleurs",
    "Esquema de colores",
  ],
  Floresta: ["Forest", "Forêt", "Bosque"],
  Oceano: ["Ocean", "Océan", "Océano"],
  Amora: ["Berry", "Mûre", "Mora"],
  "As alterações de aparência são aplicadas e guardadas automaticamente neste dispositivo.":
    [
      "Appearance changes are applied and saved automatically on this device.",
      "Les modifications d’apparence sont appliquées et enregistrées automatiquement sur cet appareil.",
      "Los cambios de apariencia se aplican y se guardan automáticamente en este dispositivo.",
    ],
  "A aparência foi aplicada, mas não foi possível guardá-la neste dispositivo.":
    [
      "The appearance was applied but could not be saved on this device.",
      "L’apparence a été appliquée, mais n’a pas pu être enregistrée sur cet appareil.",
      "La apariencia se ha aplicado, pero no se ha podido guardar en este dispositivo.",
    ],
  "Preços e épocas do hotel": [
    "Hotel pricing & seasons",
    "Tarifs et saisons de l’hôtel",
    "Precios y temporadas del hotel",
  ],
  "Defina os preços por idade, creche e meses de época alta.": [
    "Set prices by age, daycare rates, and peak-season months.",
    "Définissez les tarifs par âge, les tarifs de garderie et les mois de haute saison.",
    "Define los precios por edad, las tarifas de guardería y los meses de temporada alta.",
  ],
  "Gerir preços e épocas": [
    "Manage pricing & seasons",
    "Gérer les tarifs et saisons",
    "Gestionar precios y temporadas",
  ],
  "Dados e cópias": [
    "Data & backups",
    "Données et sauvegardes",
    "Datos y copias",
  ],
  "Guarde uma cópia ou transfira o seu hotel para outro dispositivo.": [
    "Save a backup or transfer your hotel to another device.",
    "Enregistrez une sauvegarde ou transférez votre hôtel vers un autre appareil.",
    "Guarda una copia o transfiere tu hotel a otro dispositivo.",
  ],
  "Nome do hotel": ["Hotel name", "Nom de l’hôtel", "Nombre del hotel"],
  "O seu nome": ["Your name", "Votre nom", "Tu nombre"],
  "Como se chama o seu hotel?": [
    "What is your hotel called?",
    "Comment s’appelle votre hôtel ?",
    "¿Cómo se llama tu hotel?",
  ],
  "Como se chama?": [
    "What is your name?",
    "Comment vous appelez-vous ?",
    "¿Cómo te llamas?",
  ],
  "Escolher avatar": ["Choose avatar", "Choisir un avatar", "Elegir avatar"],
  "Remover imagem": ["Remove image", "Supprimer l’image", "Eliminar imagen"],
  "PNG, JPG ou WebP · até 1 MB · opcional": [
    "PNG, JPG or WebP · up to 1 MB · optional",
    "PNG, JPG ou WebP · 1 Mo maximum · facultatif",
    "PNG, JPG o WebP · hasta 1 MB · opcional",
  ],
  "Escolha uma imagem PNG, JPG ou WebP com até 1 MB.": [
    "Choose a PNG, JPG or WebP image up to 1 MB.",
    "Choisissez une image PNG, JPG ou WebP de 1 Mo maximum.",
    "Elige una imagen PNG, JPG o WebP de hasta 1 MB.",
  ],
  "Não foi possível abrir a imagem. Tente outra fotografia.": [
    "Could not open the image. Try another photo.",
    "Impossible d’ouvrir l’image. Essayez une autre photo.",
    "No se ha podido abrir la imagen. Prueba con otra foto.",
  ],
  "Preencha o nome do hotel e o seu nome.": [
    "Enter the hotel name and your name.",
    "Renseignez le nom de l’hôtel et votre nom.",
    "Introduce el nombre del hotel y tu nombre.",
  ],
  "Guardar alterações": [
    "Save changes",
    "Enregistrer les modifications",
    "Guardar cambios",
  ],
  "A guardar…": ["Saving…", "Enregistrement…", "Guardando…"],
  "A preparar imagem…": [
    "Preparing image…",
    "Préparation de l’image…",
    "Preparando imagen…",
  ],
  "Avatar de {name}": [
    "Avatar for {name}",
    "Avatar de {name}",
    "Avatar de {name}",
  ],
  "PetStay — início": [
    "PetStay — home",
    "PetStay — accueil",
    "PetStay — inicio",
  ],
  "Gestão de hotéis para animais": [
    "Pet hotel management",
    "Gestion d’hôtels pour animaux",
    "Gestión de hoteles para mascotas",
  ],
  "PetStay — gestão de hotéis para animais": [
    "PetStay — pet hotel management",
    "PetStay — gestion d’hôtels pour animaux",
    "PetStay — gestión de hoteles para mascotas",
  ],
  "A abrir os dados do dispositivo…": [
    "Opening device data…",
    "Ouverture des données de l’appareil…",
    "Abriendo los datos del dispositivo…",
  ],
  "Não foi possível abrir os dados": [
    "Could not open your data",
    "Impossible d’ouvrir les données",
    "No se han podido abrir los datos",
  ],
  "A preparar os seus hóspedes, reservas e preços.": [
    "Preparing your guests, bookings, and prices.",
    "Préparation de vos pensionnaires, réservations et tarifs.",
    "Preparando tus huéspedes, reservas y precios.",
  ],
  "Tentar novamente": ["Try again", "Réessayer", "Volver a intentar"],
  "Recarregar dados": [
    "Reload data",
    "Recharger les données",
    "Recargar datos",
  ],
  "Tentar guardar novamente": [
    "Try saving again",
    "Réessayer l’enregistrement",
    "Volver a guardar",
  ],
  "A guardar neste dispositivo…": [
    "Saving on this device…",
    "Enregistrement sur cet appareil…",
    "Guardando en este dispositivo…",
  ],
  "Dados guardados neste dispositivo.": [
    "Data saved on this device.",
    "Données enregistrées sur cet appareil.",
    "Datos guardados en este dispositivo.",
  ],
  "Dados guardados neste dispositivo": [
    "Data saved on this device",
    "Données enregistrées sur cet appareil",
    "Datos guardados en este dispositivo",
  ],
  "MAIS TEMPO PARA OS PATUDOS": [
    "MORE TIME FOR YOUR FURRY GUESTS",
    "PLUS DE TEMPS POUR VOS PENSIONNAIRES",
    "MÁS TIEMPO PARA TUS HUÉSPEDES",
  ],
  "O seu hotel.": ["Your hotel.", "Votre hôtel.", "Tu hotel."],
  "O seu espaço.": ["Your space.", "Votre espace.", "Tu espacio."],
  "Uma casa para a gestão do seu hotel, desde o primeiro hóspede.": [
    "A home for managing your hotel, from your very first guest.",
    "Un espace pour gérer votre hôtel, dès le premier pensionnaire.",
    "Un espacio para gestionar tu hotel, desde el primer huésped.",
  ],
  "Hóspedes, tutores e reservas num só lugar": [
    "Guests, owners, and bookings in one place",
    "Pensionnaires, propriétaires et réservations au même endroit",
    "Huéspedes, tutores y reservas en un solo lugar",
  ],
  "Os seus preços, definidos por si": [
    "Your prices, set by you",
    "Vos tarifs, définis par vous",
    "Tus precios, definidos por ti",
  ],
  "Feito com carinho, para quem cuida.": [
    "Made with care, for those who care.",
    "Fait avec soin, pour ceux qui prennent soin.",
    "Hecho con cariño, para quienes cuidan.",
  ],
  "VAMOS COMEÇAR": ["LET’S GET STARTED", "COMMENÇONS", "VAMOS A EMPEZAR"],
  "Dê as boas-vindas ao seu hotel": [
    "Welcome to your hotel",
    "Bienvenue dans votre hôtel",
    "Da la bienvenida a tu hotel",
  ],
  "Crie o perfil do hotel. Depois, adicione os seus hóspedes e defina os seus preços, ao seu ritmo.":
    [
      "Create your hotel profile. Then add your guests and set your prices at your own pace.",
      "Créez le profil de votre hôtel. Ajoutez ensuite vos pensionnaires et définissez vos tarifs, à votre rythme.",
      "Crea el perfil del hotel. Después, añade tus huéspedes y define tus precios, a tu ritmo.",
    ],
  "Criar o meu hotel": ["Create my hotel", "Créer mon hôtel", "Crear mi hotel"],
  "O seu hotel começa com uma ficha limpa: sem hóspedes, reservas ou preços predefinidos.":
    [
      "Your hotel starts fresh: no guests, bookings, or preset prices.",
      "Votre hôtel démarre de zéro : sans pensionnaires, réservations ni tarifs prédéfinis.",
      "Tu hotel empieza desde cero: sin huéspedes, reservas ni precios predefinidos.",
    ],
  "Já tem um hotel? Importar cópia": [
    "Already have a hotel? Import a backup",
    "Vous avez déjà un hôtel ? Importer une sauvegarde",
    "¿Ya tienes un hotel? Importar copia",
  ],
  "Editar perfil do hotel": [
    "Edit hotel profile",
    "Modifier le profil de l’hôtel",
    "Editar perfil del hotel",
  ],
  "ÁREA DE GESTÃO": ["MANAGEMENT", "GESTION", "ÁREA DE GESTIÓN"],
  "Área de gestão": ["Management", "Gestion", "Área de gestión"],
  "Navegação principal": [
    "Main navigation",
    "Navigation principale",
    "Navegación principal",
  ],
  "Uma ajuda, muito carinho.": [
    "A little help, a lot of care.",
    "Un peu d’aide, beaucoup d’attention.",
    "Un poco de ayuda, mucho cariño.",
  ],
  "Tudo o que precisa para gerir o seu hotel, num só lugar.": [
    "Everything you need to run your hotel in one place.",
    "Tout ce qu’il vous faut pour gérer votre hôtel, au même endroit.",
    "Todo lo que necesitas para gestionar tu hotel, en un solo lugar.",
  ],
  "Conheça a sua área de gestão": [
    "Explore your workspace",
    "Découvrez votre espace de gestion",
    "Conoce tu área de gestión",
  ],
  "Gestão do hotel": [
    "Hotel management",
    "Gestion de l’hôtel",
    "Gestión del hotel",
  ],
  "Hotel aberto": ["Hotel open", "Hôtel ouvert", "Hotel abierto"],
  Notificações: ["Notifications", "Notifications", "Notificaciones"],
  "O SEU HOTEL, À SUA MEDIDA": [
    "YOUR HOTEL, YOUR WAY",
    "VOTRE HÔTEL, À VOTRE IMAGE",
    "TU HOTEL, A TU MEDIDA",
  ],
  "MUITO CARINHO. MUITAS CAUDAS A ABANAR.": [
    "LOTS OF LOVE. LOTS OF WAGGING TAILS.",
    "BEAUCOUP D’AMOUR. DES QUEUES QUI FRÉTILLENT.",
    "MUCHO CARIÑO. MUCHAS COLAS CONTENTAS.",
  ],
  "Olá, {name}": ["Hello, {name}", "Bonjour, {name}", "Hola, {name}"],
  "Veja o que se passa hoje no {hotel}.": [
    "See what’s happening at {hotel} today.",
    "Découvrez ce qui se passe aujourd’hui à {hotel}.",
    "Mira qué pasa hoy en {hotel}.",
  ],
  "Gira o seu perfil, o hotel e a aparência do PetStay.": [
    "Manage your profile, hotel, and PetStay’s appearance.",
    "Gérez votre profil, votre hôtel et l’apparence de PetStay.",
    "Gestiona tu perfil, el hotel y la apariencia de PetStay.",
  ],
  "Mais tempo para eles. Menos tempo com a papelada.": [
    "More time for them. Less time on paperwork.",
    "Plus de temps pour eux. Moins de paperasse.",
    "Más tiempo para ellos. Menos papeleo.",
  ],
  "Adicionar hóspede": [
    "Add guest",
    "Ajouter un pensionnaire",
    "Añadir huésped",
  ],
  "Adicionar hóspedes": [
    "Add guests",
    "Ajouter des pensionnaires",
    "Añadir huéspedes",
  ],
  "Nova reserva": ["New booking", "Nouvelle réservation", "Nueva reserva"],
  "Prepare o seu hotel": [
    "Get your hotel ready",
    "Préparez votre hôtel",
    "Prepara tu hotel",
  ],
  "Comece com os seus dados, ao seu ritmo.": [
    "Start with your details, at your own pace.",
    "Commencez par vos données, à votre rythme.",
    "Empieza con tus datos, a tu ritmo.",
  ],
  "Definir preços": ["Set prices", "Définir les tarifs", "Definir precios"],
  "ESTADIAS CHEIAS DE ALEGRIA": [
    "STAYS FULL OF JOY",
    "DES SÉJOURS PLEINS DE JOIE",
    "ESTANCIAS LLENAS DE ALEGRÍA",
  ],
  "Corações cheios.": [
    "Full hearts.",
    "Des cœurs comblés.",
    "Corazones llenos.",
  ],
  "Caudas a abanar.": [
    "Wagging tails.",
    "Des queues qui frétillent.",
    "Colas contentas.",
  ],
  "Conforto para eles. Tranquilidade para si.": [
    "Comfort for them. Peace of mind for you.",
    "Du confort pour eux. De la sérénité pour vous.",
    "Comodidad para ellos. Tranquilidad para ti.",
  ],
  "Veja quem está hospedado": [
    "See who’s staying",
    "Découvrez qui séjourne ici",
    "Mira quién está alojado",
  ],
  "Cão de raça Golden Retriever": [
    "Golden Retriever dog",
    "Chien Golden Retriever",
    "Perro Golden Retriever",
  ],
  "Uma segunda casa": [
    "A second home",
    "Une deuxième maison",
    "Un segundo hogar",
  ],
  "Hóspedes este mês": [
    "Guests this month",
    "Pensionnaires ce mois-ci",
    "Huéspedes este mes",
  ],
  "Cada hóspede, um novo amigo": [
    "Every guest, a new friend",
    "Chaque pensionnaire, un nouvel ami",
    "Cada huésped, un nuevo amigo",
  ],
  "Estadias no hotel": [
    "Boarding stays",
    "Séjours en pension",
    "Estancias en el hotel",
  ],
  "Noites tranquilas, manhãs felizes": [
    "Peaceful nights, happy mornings",
    "Des nuits paisibles, des matins heureux",
    "Noches tranquilas, mañanas felices",
  ],
  "Visitas à creche": [
    "Daycare visits",
    "Visites à la garderie",
    "Visitas a la guardería",
  ],
  "Um dia inteiro de brincadeira": [
    "A whole day of play",
    "Une journée entière de jeux",
    "Un día entero de juegos",
  ],
  "Receita das reservas": [
    "Booking revenue",
    "Revenus des réservations",
    "Ingresos por reservas",
  ],
  "Das reservas deste mês": [
    "From this month’s bookings",
    "Des réservations de ce mois",
    "De las reservas de este mes",
  ],
  "Calendário de estadias": [
    "Stay calendar",
    "Calendrier des séjours",
    "Calendario de estancias",
  ],
  "Calendário de reservas": [
    "Booking calendar",
    "Calendrier des réservations",
    "Calendario de reservas",
  ],
  estadia: ["stay", "séjour", "estancia"],
  estadias: ["stays", "séjours", "estancias"],
  "Pequenas aventuras, tudo planeado.": [
    "Little adventures, all planned out.",
    "De petites aventures, bien organisées.",
    "Pequeñas aventuras, todo planeado.",
  ],
  "Mês anterior": ["Previous month", "Mois précédent", "Mes anterior"],
  "Mês seguinte": ["Next month", "Mois suivant", "Mes siguiente"],
  "Ainda não há reservas": [
    "No bookings yet",
    "Aucune réservation pour le moment",
    "Todavía no hay reservas",
  ],
  "Criar primeira reserva": [
    "Create first booking",
    "Créer la première réservation",
    "Crear primera reserva",
  ],
  "Adicionar primeiro hóspede": [
    "Add first guest",
    "Ajouter le premier pensionnaire",
    "Añadir primer huésped",
  ],
  "As estadias dos seus hóspedes vão aparecer aqui.": [
    "Your guests’ stays will appear here.",
    "Les séjours de vos pensionnaires apparaîtront ici.",
    "Las estancias de tus huéspedes aparecerán aquí.",
  ],
  HÓSPEDE: ["GUEST", "PENSIONNAIRE", "HUÉSPED"],
  Hóspede: ["Guest", "Pensionnaire", "Huésped"],
  Pago: ["Paid", "Payé", "Pagado"],
  Pendente: ["Pending", "En attente", "Pendiente"],
  "Ver todas as reservas": [
    "View all bookings",
    "Voir toutes les réservations",
    "Ver todas las reservas",
  ],
  "O primeiro amigo está por chegar": [
    "Your first friend is on the way",
    "Votre premier ami arrive bientôt",
    "El primer amigo está por llegar",
  ],
  "Adicione o nome, o tutor e os dados do seu primeiro hóspede.": [
    "Add your first guest’s name, owner, and details.",
    "Ajoutez le nom, le propriétaire et les informations de votre premier pensionnaire.",
    "Añade el nombre, el tutor y los datos de tu primer huésped.",
  ],
  TUTOR: ["OWNER", "PROPRIÉTAIRE", "TUTOR"],
  "Pagamentos e saldos": [
    "Payments & balances",
    "Paiements et soldes",
    "Pagos y saldos",
  ],
  "Todas as reservas": [
    "All bookings",
    "Toutes les réservations",
    "Todas las reservas",
  ],
  "Procurar hóspede": [
    "Search guests",
    "Rechercher un pensionnaire",
    "Buscar huésped",
  ],
  "Procurar hóspede…": [
    "Search guests…",
    "Rechercher un pensionnaire…",
    "Buscar huésped…",
  ],
  Estadia: ["Stay", "Séjour", "Estancia"],
  Datas: ["Dates", "Dates", "Fechas"],
  Total: ["Total", "Total", "Total"],
  Pagamento: ["Payment", "Paiement", "Pago"],
  "Nenhum resultado": ["No results", "Aucun résultat", "Sin resultados"],
  "Ainda não há pagamentos": [
    "No payments yet",
    "Aucun paiement pour le moment",
    "Todavía no hay pagos",
  ],
  "Limpar pesquisa": [
    "Clear search",
    "Effacer la recherche",
    "Borrar búsqueda",
  ],
  "Criar reserva": ["Create booking", "Créer une réservation", "Crear reserva"],
  "Experimente procurar outro hóspede.": [
    "Try searching for another guest.",
    "Essayez de rechercher un autre pensionnaire.",
    "Prueba a buscar otro huésped.",
  ],
  "Os registos aparecem aqui depois de criar a primeira reserva.": [
    "Records appear here after you create your first booking.",
    "Les données apparaîtront ici après votre première réservation.",
    "Los registros aparecerán aquí después de crear la primera reserva.",
  ],
  "✓ Pago": ["✓ Paid", "✓ Payé", "✓ Pagado"],
  "Marcar como pago": [
    "Mark as paid",
    "Marquer comme payé",
    "Marcar como pagado",
  ],
  "Um preço justo para cada hóspede": [
    "A fair price for every guest",
    "Un tarif juste pour chaque pensionnaire",
    "Un precio justo para cada huésped",
  ],
  "Preços do hotel por noite. Cachorro: menos de 1 ano · Adulto: 1–7 anos · Sénior: 8 ou mais anos.":
    [
      "Boarding prices per night. Puppy: under 1 year · Adult: 1–7 years · Senior: 8 years or older.",
      "Tarifs de pension par nuit. Chiot : moins d’un an · Adulte : 1–7 ans · Senior : 8 ans ou plus.",
      "Precios de alojamiento por noche. Cachorro: menos de 1 año · Adulto: 1–7 años · Sénior: 8 años o más.",
    ],
  "Faixa etária": ["Age group", "Tranche d’âge", "Grupo de edad"],
  "Época baixa (€)": [
    "Low season (€)",
    "Basse saison (€)",
    "Temporada baja (€)",
  ],
  "Época alta (€)": [
    "High season (€)",
    "Haute saison (€)",
    "Temporada alta (€)",
  ],
  "Por definir": ["Not set", "À définir", "Por definir"],
  "Preço de {age} — época alta": [
    "{age} price — high season",
    "Tarif {age} — haute saison",
    "Precio de {age} — temporada alta",
  ],
  "Preço de {age} — época baixa": [
    "{age} price — low season",
    "Tarif {age} — basse saison",
    "Precio de {age} — temporada baja",
  ],
  "Preço diário da creche": [
    "Daily daycare price",
    "Tarif journalier de garderie",
    "Precio diario de guardería",
  ],
  "Escolha os meses de época alta": [
    "Choose high-season months",
    "Choisissez les mois de haute saison",
    "Elige los meses de temporada alta",
  ],
  "Os restantes meses usam os preços de época baixa. As alterações são guardadas automaticamente.":
    [
      "Other months use low-season prices. Changes are saved automatically.",
      "Les autres mois utilisent les tarifs de basse saison. Les modifications sont enregistrées automatiquement.",
      "Los demás meses usan precios de temporada baja. Los cambios se guardan automáticamente.",
    ],
  "Um olhar sobre o potencial": [
    "A look at your potential",
    "Un aperçu de votre potentiel",
    "Una mirada al potencial",
  ],
  "Simulador de receita mensal": [
    "Monthly revenue simulator",
    "Simulateur de revenus mensuels",
    "Simulador de ingresos mensuales",
  ],
  "Projeção para {year}": [
    "Forecast for {year}",
    "Projection pour {year}",
    "Proyección para {year}",
  ],
  Vagas: ["Spaces", "Places", "Plazas"],
  Ocupação: ["Occupancy", "Occupation", "Ocupación"],
  "{month} · estimativa de hotel para adultos": [
    "{month} · adult boarding estimate",
    "{month} · estimation de pension pour adultes",
    "{month} · estimación de alojamiento para adultos",
  ],
  "O seu simulador começa com os seus preços": [
    "Your simulator starts with your prices",
    "Votre simulateur commence par vos tarifs",
    "Tu simulador empieza con tus precios",
  ],
  "Defina o preço de hotel para adultos para calcular uma estimativa.": [
    "Set the adult boarding price to calculate an estimate.",
    "Définissez le tarif de pension pour adultes pour calculer une estimation.",
    "Define el precio de alojamiento para adultos para calcular una estimación.",
  ],
  "Receita estimada": [
    "Estimated revenue",
    "Revenus estimés",
    "Ingresos estimados",
  ],
  "PLANEIE COM TRANQUILIDADE": [
    "PLAN WITH PEACE OF MIND",
    "PLANIFIEZ EN TOUTE SÉRÉNITÉ",
    "PLANIFICA CON TRANQUILIDAD",
  ],
  "Cada época": ["Every season", "Chaque saison", "Cada temporada"],
  "tem o seu encanto.": [
    "has its charm.",
    "a son charme.",
    "tiene su encanto.",
  ],
  "Defina os preços para os verões mais concorridos e os dias tranquilos. Nós fazemos as contas.":
    [
      "Set prices for busy summers and quiet days. We’ll do the maths.",
      "Définissez les tarifs des étés animés et des jours tranquilles. Nous faisons les calculs.",
      "Define los precios para los veranos más concurridos y los días tranquilos. Nosotros hacemos las cuentas.",
    ],
  "Gerir preços por época": [
    "Manage seasonal prices",
    "Gérer les tarifs saisonniers",
    "Gestionar precios por temporada",
  ],
  "Feito com carinho, para os nossos patudos.": [
    "Made with love for our furry friends.",
    "Fait avec amour pour nos amis à quatre pattes.",
    "Hecho con cariño para nuestros amigos peludos.",
  ],
  Fechar: ["Close", "Fermer", "Cerrar"],
  "Um novo amigo de quatro patas": [
    "A new four-legged friend",
    "Un nouvel ami à quatre pattes",
    "Un nuevo amigo de cuatro patas",
  ],
  "Planear uma boa estadia": [
    "Plan a lovely stay",
    "Organiser un beau séjour",
    "Planear una buena estancia",
  ],
  "Perfil do hotel": ["Hotel profile", "Profil de l’hôtel", "Perfil del hotel"],
  "Bem-vindo ao PetStay": [
    "Welcome to PetStay",
    "Bienvenue sur PetStay",
    "Bienvenido a PetStay",
  ],
  "Novidades do seu hotel": [
    "Hotel updates",
    "Actualités de votre hôtel",
    "Novedades de tu hotel",
  ],
  "Vamos conhecer o primeiro hóspede": [
    "Let’s meet your first guest",
    "Faisons connaissance avec le premier pensionnaire",
    "Vamos a conocer al primer huésped",
  ],
  "Adicione um hóspede e o respetivo tutor antes de criar a reserva.": [
    "Add a guest and their owner before creating a booking.",
    "Ajoutez un pensionnaire et son propriétaire avant de créer une réservation.",
    "Añade un huésped y su tutor antes de crear la reserva.",
  ],
  "Nome do cão": ["Dog’s name", "Nom du chien", "Nombre del perro"],
  "Nome do tutor": ["Owner’s name", "Nom du propriétaire", "Nombre del tutor"],
  "Telefone do tutor": [
    "Owner’s phone number",
    "Téléphone du propriétaire",
    "Teléfono del tutor",
  ],
  "Nome do contacto (opcional)": [
    "Contact name (optional)",
    "Nom du contact (facultatif)",
    "Nombre del contacto (opcional)",
  ],
  "Adicionar número": ["Add number", "Ajouter le numéro", "Añadir número"],
  "Atualizar número": ["Update number", "Mettre à jour le numéro", "Actualizar número"],
  "Editar telefone {number}": [
    "Edit phone number {number}",
    "Modifier le numéro de téléphone {number}",
    "Editar teléfono {number}",
  ],
  "Remover telefone {number}": [
    "Remove phone number {number}",
    "Supprimer le numéro de téléphone {number}",
    "Eliminar teléfono {number}",
  ],
  "Confirme ou cancele o número antes de guardar o hóspede.": [
    "Confirm or cancel the number before saving the guest.",
    "Confirmez ou annulez le numéro avant d’enregistrer l’hôte.",
    "Confirma o cancela el número antes de guardar el huésped.",
  ],
  Editar: ["Edit", "Modifier", "Editar"],
  Remover: ["Remove", "Supprimer", "Eliminar"],
  Raça: ["Breed", "Race", "Raza"],
  "+ Adicionar primeiro um novo hóspede": [
    "+ Add a new guest first",
    "+ Ajouter d’abord un nouveau pensionnaire",
    "+ Añadir primero un nuevo huésped",
  ],
  "Tipo de estadia": ["Stay type", "Type de séjour", "Tipo de estancia"],
  "Data de entrada / dia de creche": [
    "Check-in date / daycare day",
    "Date d’arrivée / jour de garderie",
    "Fecha de entrada / día de guardería",
  ],
  "Data de saída (hotel)": [
    "Check-out date (boarding)",
    "Date de départ (pension)",
    "Fecha de salida (alojamiento)",
  ],
  "O hotel é cobrado por noite, de acordo com a época e a faixa etária do cão. A creche tem um preço diário.":
    [
      "Boarding is charged per night based on the season and the dog’s age group. Daycare has a daily rate.",
      "La pension est facturée par nuit, selon la saison et l’âge du chien. La garderie a un tarif journalier.",
      "El alojamiento se cobra por noche, según la temporada y la edad del perro. La guardería tiene una tarifa diaria.",
    ],
  "Guardar hóspede": [
    "Save guest",
    "Enregistrer le pensionnaire",
    "Guardar huésped",
  ],
  "Adicione os hóspedes, defina os preços por época e crie uma reserva. Acompanhe os saldos em Pagamentos e explore a receita potencial no simulador.":
    [
      "Add guests, set seasonal prices, and create a booking. Track balances in Payments and explore potential revenue in the simulator.",
      "Ajoutez des pensionnaires, définissez les tarifs saisonniers et créez une réservation. Suivez les soldes dans Paiements et explorez les revenus potentiels dans le simulateur.",
      "Añade huéspedes, define los precios por temporada y crea una reserva. Consulta los saldos en Pagos y explora los ingresos potenciales en el simulador.",
    ],
  "Os dados ficam guardados neste navegador, no telemóvel. Exporte cópias regularmente em Dados e cópias.":
    [
      "Data is saved in this browser on your phone. Export backups regularly in Data & backups.",
      "Les données sont enregistrées dans ce navigateur sur votre téléphone. Exportez régulièrement des sauvegardes dans Données et sauvegardes.",
      "Los datos se guardan en este navegador, en el móvil. Exporta copias regularmente en Datos y copias.",
    ],
  "Os dados ficam guardados num ficheiro neste dispositivo. Use Dados e cópias para transferir o hotel para o telemóvel.":
    [
      "Data is saved in a file on this device. Use Data & backups to transfer your hotel to your phone.",
      "Les données sont enregistrées dans un fichier sur cet appareil. Utilisez Données et sauvegardes pour transférer votre hôtel sur votre téléphone.",
      "Los datos se guardan en un archivo en este dispositivo. Usa Datos y copias para transferir el hotel al móvil.",
    ],
  "{count} reserva tem pagamentos pendentes. Aceda a Pagamentos para registar um pagamento.":
    [
      "{count} booking has outstanding payments. Go to Payments to record a payment.",
      "{count} réservation a un paiement en attente. Accédez à Paiements pour enregistrer un paiement.",
      "{count} reserva tiene pagos pendientes. Ve a Pagos para registrar un pago.",
    ],
  "{count} reservas têm pagamentos pendentes. Aceda a Pagamentos para registar um pagamento.":
    [
      "{count} bookings have outstanding payments. Go to Payments to record a payment.",
      "{count} réservations ont des paiements en attente. Accédez à Paiements pour enregistrer un paiement.",
      "{count} reservas tienen pagos pendientes. Ve a Pagos para registrar un pago.",
    ],
  "Leve o seu hotel consigo. Exporte uma cópia neste dispositivo e importe-a no computador ou no telemóvel.":
    [
      "Take your hotel with you. Export a backup on this device and import it on your computer or phone.",
      "Emportez votre hôtel avec vous. Exportez une sauvegarde sur cet appareil et importez-la sur votre ordinateur ou téléphone.",
      "Lleva tu hotel contigo. Exporta una copia en este dispositivo e impórtala en el ordenador o el móvil.",
    ],
  "Exportar cópia": [
    "Export backup",
    "Exporter une sauvegarde",
    "Exportar copia",
  ],
  "Escolher cópia para importar": [
    "Choose backup to import",
    "Choisir une sauvegarde à importer",
    "Elegir copia para importar",
  ],
  "Ficheiro de cópia PetStay": [
    "PetStay backup file",
    "Fichier de sauvegarde PetStay",
    "Archivo de copia de PetStay",
  ],
  "Guardar ficheiro": [
    "Save file",
    "Enregistrer le fichier",
    "Guardar archivo",
  ],
  "Cópia PetStay": ["PetStay backup", "Sauvegarde PetStay", "Copia de PetStay"],
  "Partilhar cópia": [
    "Share backup",
    "Partager la sauvegarde",
    "Compartir copia",
  ],
  "A cópia inclui o perfil e avatar, hóspedes e tutores, reservas, pagamentos, preços e simulador. Transfira o ficheiro por AirDrop, cabo ou um serviço de ficheiros à sua escolha.":
    [
      "The backup includes your profile and avatar, guests and owners, bookings, payments, prices, and simulator. Transfer the file using AirDrop, a cable, or a file service of your choice.",
      "La sauvegarde comprend le profil et l’avatar, les pensionnaires et propriétaires, les réservations, les paiements, les tarifs et le simulateur. Transférez le fichier par AirDrop, câble ou le service de votre choix.",
      "La copia incluye el perfil y el avatar, huéspedes y tutores, reservas, pagos, precios y simulador. Transfiere el archivo por AirDrop, cable o el servicio de archivos que prefieras.",
    ],
  "PRÉ-VISUALIZAÇÃO DA CÓPIA": [
    "BACKUP PREVIEW",
    "APERÇU DE LA SAUVEGARDE",
    "VISTA PREVIA DE LA COPIA",
  ],
  Pagas: ["Paid", "Payées", "Pagadas"],
  "Exportada em {date}": [
    "Exported on {date}",
    "Exportée le {date}",
    "Exportada el {date}",
  ],
  "A importação substitui todos os dados deste dispositivo. Não junta alterações feitas nos dois dispositivos. A versão anterior fica disponível em «Recuperar dados anteriores».":
    [
      "Importing replaces all data on this device. It does not merge changes from both devices. The previous version remains available under ‘Recover previous data’.",
      "L’importation remplace toutes les données de cet appareil. Elle ne fusionne pas les modifications des deux appareils. La version précédente reste disponible dans « Restaurer les données précédentes ».",
      "La importación sustituye todos los datos de este dispositivo. No combina cambios de ambos dispositivos. La versión anterior queda disponible en «Recuperar datos anteriores».",
    ],
  "Confirmo que quero substituir os dados deste dispositivo.": [
    "I confirm that I want to replace the data on this device.",
    "Je confirme vouloir remplacer les données de cet appareil.",
    "Confirmo que quiero sustituir los datos de este dispositivo.",
  ],
  "A importar…": ["Importing…", "Importation…", "Importando…"],
  "Importar e substituir": [
    "Import & replace",
    "Importer et remplacer",
    "Importar y sustituir",
  ],
  Cancelar: ["Cancel", "Annuler", "Cancelar"],
  "Recuperar dados anteriores": [
    "Recover previous data",
    "Restaurer les données précédentes",
    "Recuperar datos anteriores",
  ],
  "Os dispositivos funcionam de forma independente. Para levar alterações de volta, exporte uma nova cópia no dispositivo mais atualizado. Guarde estas cópias num local privado.":
    [
      "Devices work independently. To bring changes back, export a new backup from the most up-to-date device. Keep these backups in a private location.",
      "Les appareils fonctionnent indépendamment. Pour récupérer vos modifications, exportez une nouvelle sauvegarde depuis l’appareil le plus à jour. Conservez ces sauvegardes dans un endroit privé.",
      "Los dispositivos funcionan de forma independiente. Para recuperar los cambios, exporta una nueva copia desde el dispositivo más actualizado. Guarda estas copias en un lugar privado.",
    ],
  "Cópia preparada. Toque em «Guardar ficheiro» ou partilhe-a com o outro dispositivo.":
    [
      "Backup ready. Tap ‘Save file’ or share it with your other device.",
      "Sauvegarde prête. Appuyez sur « Enregistrer le fichier » ou partagez-la avec l’autre appareil.",
      "Copia preparada. Pulsa «Guardar archivo» o compártela con el otro dispositivo.",
    ],
  "Dados importados e guardados neste dispositivo.": [
    "Data imported and saved on this device.",
    "Données importées et enregistrées sur cet appareil.",
    "Datos importados y guardados en este dispositivo.",
  ],
  "Ainda não existe uma cópia anterior à importação neste dispositivo.": [
    "No pre-import backup is available on this device yet.",
    "Aucune sauvegarde antérieure à l’importation n’est disponible sur cet appareil.",
    "Todavía no existe una copia anterior a la importación en este dispositivo.",
  ],
  "Não foi possível partilhar. Use o ficheiro guardado nas transferências.": [
    "Could not share the backup. Use the file saved in Downloads.",
    "Impossible de partager la sauvegarde. Utilisez le fichier enregistré dans les téléchargements.",
    "No se ha podido compartir. Usa el archivo guardado en Descargas.",
  ],
  "A cópia excede o limite de 10 MB.": [
    "The backup exceeds the 10 MB limit.",
    "La sauvegarde dépasse la limite de 10 Mo.",
    "La copia supera el límite de 10 MB.",
  ],
  "Este ficheiro não contém uma cópia JSON válida. Nenhum dado foi alterado.": [
    "This file does not contain a valid JSON backup. No data was changed.",
    "Ce fichier ne contient pas de sauvegarde JSON valide. Aucune donnée n’a été modifiée.",
    "Este archivo no contiene una copia JSON válida. No se ha modificado ningún dato.",
  ],
  "Formato de cópia incompatível. Exporte os dados a partir de uma versão atual do PetStay.":
    [
      "Incompatible backup format. Export your data from a current version of PetStay.",
      "Format de sauvegarde incompatible. Exportez les données depuis une version à jour de PetStay.",
      "Formato de copia incompatible. Exporta los datos desde una versión actual de PetStay.",
    ],
  "A cópia é inválida ou pertence a uma versão mais recente do PetStay.": [
    "The backup is invalid or belongs to a newer version of PetStay.",
    "La sauvegarde est invalide ou provient d’une version plus récente de PetStay.",
    "La copia no es válida o pertenece a una versión más reciente de PetStay.",
  ],
  "Escolha uma cópia exportada pelo PetStay ou o ficheiro data/hotel.json do computador.":
    [
      "Choose a backup exported by PetStay or the computer’s data/hotel.json file.",
      "Choisissez une sauvegarde exportée par PetStay ou le fichier data/hotel.json de l’ordinateur.",
      "Elige una copia exportada por PetStay o el archivo data/hotel.json del ordenador.",
    ],
  "Esta cópia não tem um perfil de hotel. Conclua o registo no dispositivo de origem antes de exportar.":
    [
      "This backup has no hotel profile. Complete setup on the original device before exporting.",
      "Cette sauvegarde ne contient pas de profil d’hôtel. Terminez la configuration sur l’appareil d’origine avant d’exporter.",
      "Esta copia no tiene un perfil de hotel. Completa el registro en el dispositivo de origen antes de exportar.",
    ],
  "Instalar PetStay": [
    "Install PetStay",
    "Installer PetStay",
    "Instalar PetStay",
  ],
  "O seu hotel, sempre consigo": [
    "Your hotel, always with you",
    "Votre hôtel, toujours avec vous",
    "Tu hotel, siempre contigo",
  ],
  "PetStay no seu ecrã principal": [
    "PetStay on your home screen",
    "PetStay sur votre écran d’accueil",
    "PetStay en tu pantalla de inicio",
  ],
  "Pronto para usar sem ligação, com os dados neste dispositivo.": [
    "Ready to use offline, with data on this device.",
    "Prêt à être utilisé hors ligne, avec les données sur cet appareil.",
    "Listo para usar sin conexión, con los datos en este dispositivo.",
  ],
  "Abra uma vez com ligação para preparar o uso offline.": [
    "Open once while online to prepare for offline use.",
    "Ouvrez l’application une fois en ligne pour préparer l’utilisation hors ligne.",
    "Abre la aplicación una vez con conexión para preparar el uso sin conexión.",
  ],
  "No iPhone: Safari → Partilhar → Adicionar ao ecrã principal. No Android: menu do navegador → Instalar aplicação.":
    [
      "On iPhone: Safari → Share → Add to Home Screen. On Android: browser menu → Install app.",
      "Sur iPhone : Safari → Partager → Sur l’écran d’accueil. Sur Android : menu du navigateur → Installer l’application.",
      "En iPhone: Safari → Compartir → Añadir a pantalla de inicio. En Android: menú del navegador → Instalar aplicación.",
    ],
  Instalar: ["Install", "Installer", "Instalar"],
  "Atualizar aplicação": [
    "Update app",
    "Mettre à jour l’application",
    "Actualizar aplicación",
  ],
  "Não foi possível preparar o modo offline. Verifique a ligação e reabra a aplicação.":
    [
      "Could not prepare offline mode. Check your connection and reopen the app.",
      "Impossible de préparer le mode hors ligne. Vérifiez votre connexion et rouvrez l’application.",
      "No se ha podido preparar el modo sin conexión. Comprueba la conexión y vuelve a abrir la aplicación.",
    ],
  "Guarde as alterações antes de atualizar a aplicação.": [
    "Save your changes before updating the app.",
    "Enregistrez vos modifications avant de mettre à jour l’application.",
    "Guarda los cambios antes de actualizar la aplicación.",
  ],
  "Preencha o perfil do hotel para começar.": [
    "Complete your hotel profile to get started.",
    "Complétez le profil de votre hôtel pour commencer.",
    "Completa el perfil del hotel para empezar.",
  ],
  "Os dados têm um formato inválido. Nenhuma alteração foi gravada.": [
    "The data format is invalid. No changes were saved.",
    "Le format des données est invalide. Aucune modification n’a été enregistrée.",
    "Los datos tienen un formato no válido. No se ha guardado ningún cambio.",
  ],
  "Adicione e selecione um hóspede antes de criar a reserva.": [
    "Add and select a guest before creating a booking.",
    "Ajoutez et sélectionnez un pensionnaire avant de créer la réservation.",
    "Añade y selecciona un huésped antes de crear la reserva.",
  ],
  "Defina o preço diário da creche em Preços e épocas antes de criar esta reserva.":
    [
      "Set the daily daycare price in Pricing & seasons before creating this booking.",
      "Définissez le tarif journalier de garderie dans Tarifs et saisons avant de créer cette réservation.",
      "Define el precio diario de guardería en Precios y temporadas antes de crear esta reserva.",
    ],
  "A data de saída deve ser posterior à data de entrada.": [
    "The check-out date must be after the check-in date.",
    "La date de départ doit être postérieure à la date d’arrivée.",
    "La fecha de salida debe ser posterior a la fecha de entrada.",
  ],
  "Defina o preço de hotel para a faixa etária e época desta estadia em Preços e épocas.":
    [
      "Set the boarding price for this age group and season in Pricing & seasons.",
      "Définissez le tarif de pension pour cet âge et cette saison dans Tarifs et saisons.",
      "Define el precio de alojamiento para esta edad y temporada en Precios y temporadas.",
    ],
  "Resolva o erro de gravação antes de transferir dados.": [
    "Resolve the save error before transferring data.",
    "Résolvez l’erreur d’enregistrement avant de transférer des données.",
    "Resuelve el error de guardado antes de transferir datos.",
  ],
  "Os dados ainda não estão disponíveis.": [
    "Data is not available yet.",
    "Les données ne sont pas encore disponibles.",
    "Los datos todavía no están disponibles.",
  ],
  "Aguarde até a gravação terminar.": [
    "Wait until saving is complete.",
    "Attendez la fin de l’enregistrement.",
    "Espera a que termine el guardado.",
  ],
  "Não foi possível contactar o servidor local. Inicie a aplicação com npm run dev ou npm start e tente novamente.":
    [
      "Could not contact the local server. Start the app with npm run dev or npm start and try again.",
      "Impossible de contacter le serveur local. Lancez l’application avec npm run dev ou npm start, puis réessayez.",
      "No se ha podido contactar con el servidor local. Inicia la aplicación con npm run dev o npm start y vuelve a intentarlo.",
    ],
  "O armazenamento do dispositivo não está disponível. Abra a aplicação através do servidor local.":
    [
      "Device storage is unavailable. Open the app through the local server.",
      "Le stockage de l’appareil est indisponible. Ouvrez l’application via le serveur local.",
      "El almacenamiento del dispositivo no está disponible. Abre la aplicación a través del servidor local.",
    ],
  "Não foi possível aceder aos dados do dispositivo.": [
    "Could not access device data.",
    "Impossible d’accéder aux données de l’appareil.",
    "No se ha podido acceder a los datos del dispositivo.",
  ],
  "O armazenamento do dispositivo devolveu dados inválidos.": [
    "Device storage returned invalid data.",
    "Le stockage de l’appareil a renvoyé des données invalides.",
    "El almacenamiento del dispositivo ha devuelto datos no válidos.",
  ],
  "Não foi possível abrir a cópia anterior à importação.": [
    "Could not open the pre-import backup.",
    "Impossible d’ouvrir la sauvegarde antérieure à l’importation.",
    "No se ha podido abrir la copia anterior a la importación.",
  ],
  "A cópia de recuperação é inválida.": [
    "The recovery backup is invalid.",
    "La sauvegarde de récupération est invalide.",
    "La copia de recuperación no es válida.",
  ],
  "O armazenamento deste navegador não está disponível. Abra o PetStay num navegador normal, fora do modo privado.":
    [
      "Browser storage is unavailable. Open PetStay in a regular browser window, outside private mode.",
      "Le stockage du navigateur est indisponible. Ouvrez PetStay dans une fenêtre normale, hors navigation privée.",
      "El almacenamiento del navegador no está disponible. Abre PetStay en una ventana normal, fuera del modo privado.",
    ],
  "Não foi possível abrir os dados deste dispositivo. Verifique as permissões de armazenamento do navegador.":
    [
      "Could not open this device’s data. Check browser storage permissions.",
      "Impossible d’ouvrir les données de cet appareil. Vérifiez les autorisations de stockage du navigateur.",
      "No se han podido abrir los datos de este dispositivo. Comprueba los permisos de almacenamiento del navegador.",
    ],
  "Feche as outras janelas do PetStay e tente novamente.": [
    "Close other PetStay windows and try again.",
    "Fermez les autres fenêtres de PetStay et réessayez.",
    "Cierra las otras ventanas de PetStay y vuelve a intentarlo.",
  ],
  "O registo guardado está danificado. Importe uma cópia de segurança para recuperar os dados.":
    [
      "The saved record is damaged. Import a backup to recover your data.",
      "L’enregistrement est endommagé. Importez une sauvegarde pour récupérer vos données.",
      "El registro guardado está dañado. Importa una copia de seguridad para recuperar los datos.",
    ],
  "Não foi possível ler os dados guardados no telemóvel.": [
    "Could not read the data saved on your phone.",
    "Impossible de lire les données enregistrées sur votre téléphone.",
    "No se han podido leer los datos guardados en el móvil.",
  ],
  "Revisão inválida.": [
    "Invalid revision.",
    "Révision invalide.",
    "Revisión no válida.",
  ],
  "Os dados foram alterados noutra janela. Recarregue a aplicação antes de continuar.":
    [
      "Data was changed in another window. Reload the app before continuing.",
      "Les données ont été modifiées dans une autre fenêtre. Rechargez l’application avant de continuer.",
      "Los datos se han modificado en otra ventana. Recarga la aplicación antes de continuar.",
    ],
  "Não foi possível guardar no telemóvel. Verifique o espaço disponível e exporte uma cópia dos seus dados.":
    [
      "Could not save on your phone. Check available space and export a backup.",
      "Impossible d’enregistrer sur votre téléphone. Vérifiez l’espace disponible et exportez une sauvegarde.",
      "No se ha podido guardar en el móvil. Comprueba el espacio disponible y exporta una copia de tus datos.",
    ],
  "Formato de ficheiro desconhecido.": [
    "Unknown file format.",
    "Format de fichier inconnu.",
    "Formato de archivo desconocido.",
  ],
  "Cópia de recuperação inválida.": [
    "Invalid recovery backup.",
    "Sauvegarde de récupération invalide.",
    "Copia de recuperación no válida.",
  ],
  "Endereço inválido.": [
    "Invalid address.",
    "Adresse invalide.",
    "Dirección no válida.",
  ],
  "Ficheiro não disponível.": [
    "File unavailable.",
    "Fichier indisponible.",
    "Archivo no disponible.",
  ],
  "O acesso aos dados só é permitido neste dispositivo.": [
    "Data access is only allowed on this device.",
    "L’accès aux données est autorisé uniquement sur cet appareil.",
    "Solo se permite acceder a los datos desde este dispositivo.",
  ],
  "Não foi possível ler os dados do dispositivo. O ficheiro foi preservado; verifique a pasta data ou restaure a cópia .bak antes de continuar.":
    [
      "Could not read device data. The file was preserved; check the data folder or restore the .bak backup before continuing.",
      "Impossible de lire les données de l’appareil. Le fichier a été conservé ; vérifiez le dossier data ou restaurez la sauvegarde .bak avant de continuer.",
      "No se han podido leer los datos del dispositivo. El archivo se ha conservado; comprueba la carpeta data o restaura la copia .bak antes de continuar.",
    ],
  "Método não permitido.": [
    "Method not allowed.",
    "Méthode non autorisée.",
    "Método no permitido.",
  ],
  "É necessário enviar dados em JSON.": [
    "Data must be sent as JSON.",
    "Les données doivent être envoyées au format JSON.",
    "Los datos deben enviarse en JSON.",
  ],
  "O ficheiro excede o limite de 10 MB.": [
    "The file exceeds the 10 MB limit.",
    "Le fichier dépasse la limite de 10 Mo.",
    "El archivo supera el límite de 10 MB.",
  ],
  "JSON inválido. Nenhuma alteração foi gravada.": [
    "Invalid JSON. No changes were saved.",
    "JSON invalide. Aucune modification n’a été enregistrée.",
    "JSON no válido. No se ha guardado ningún cambio.",
  ],
  "Não foi possível guardar os dados neste dispositivo. Verifique o espaço livre e as permissões da pasta data antes de tentar novamente.":
    [
      "Could not save data on this device. Check free space and data folder permissions before trying again.",
      "Impossible d’enregistrer les données sur cet appareil. Vérifiez l’espace libre et les autorisations du dossier data avant de réessayer.",
      "No se han podido guardar los datos en este dispositivo. Comprueba el espacio libre y los permisos de la carpeta data antes de volver a intentarlo.",
    ],
} as const satisfies Record<string, readonly [string, string, string]>;
