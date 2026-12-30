/* As 30 lições. Cada linha: português | francês | como se lê | italiano | como se lê
   {o/a}  = forma masculina/feminina, conforme o ajuste de quem estuda
   <a~b>  = texto em português que muda entre a lição de francês (a) e a de italiano (b)
   O número do dia + a posição da linha formam o código da frase no progresso salvo:
   corrija textos à vontade, mas acrescente linhas novas só no fim de cada dia. */
const DIAS = [
{ n: 'Olá e tchau', f: `
Olá, bom dia|Bonjour|bõ-jur|Buongiorno|buon-DJOR-no
Boa noite (ao chegar)|Bonsoir|bõ-suar|Buonasera|buo-na-SE-ra
Oi (informal)|Salut|sa-lü|Ciao|TCHAU
Até logo|Au revoir|ô rö-vuar|Arrivederci|ar-ri-ve-DER-tchi
Boa noite (ao ir dormir)|Bonne nuit|bón nüí|Buonanotte|buo-na-NÓT-te
Tudo bem?|Ça va ?|sa va|Come va?|CO-me va
Tudo bem, e você?|Ça va bien, et vous ?|sa va biẽ, ê vu|Bene, e Lei?|BÉ-ne, e LÉI
Muito bem, obrigad{o/a}|Très bien, merci|tré biẽ, mér-ssi|Molto bene, grazie|MOL-to BÉ-ne, GRA-tsie
Tenha um bom dia|Bonne journée|bón jur-nê|Buona giornata|BUÓ-na djor-NA-ta
Até amanhã|À demain|a dö-mẽ|A domani|a do-MA-ni`,
 tf: 'Na França, "bonjour" vem antes de tudo. Entrou na loja, no ônibus ou no elevador, cumprimente. Fazer um pedido sem dizer bonjour soa grosseiro.',
 ti: '"Buongiorno" vale durante o dia; do fim da tarde em diante, "buonasera". "Ciao" é só para quem você já conhece. Em loja, prefira "buongiorno".' },

{ n: 'Palavras mágicas', f: `
Por favor|S'il vous plaît|sil vu plé|Per favore|per fa-VO-re
Obrigad{o/a}|Merci|mér-ssi|Grazie|GRA-tsie
Muito obrigad{o/a}|Merci beaucoup|mér-ssi bô-ku|Grazie mille|GRA-tsie MIL-le
De nada|De rien|dö riẽ|Prego|PRÉ-go
Com licença (para chamar alguém)|Excusez-moi|êks-kü-zê muá|Mi scusi|mi SCU-zi
Com licença (para passar)|Pardon|par-dõ|Permesso|per-MÊS-so
Sinto muito|Je suis désolé{/e}|jö süí dê-zô-lê|Mi dispiace|mi dis-PIA-tche
Sim|Oui|uí|Sì|si
Não|Non|nõ|No|nó
Está bem, combinado|D'accord|da-kór|Va bene|va BÉ-ne`,
 tf: 'O "u" francês (salut, excusez) não existe em português: faça boca de "u" e fale "i". Aqui no app ele aparece como "ü".',
 ti: '"Prego" é coringa: quer dizer "de nada", "pois não", "fique à vontade" e "pode passar". Preste atenção no gesto que vem junto.' },

{ n: 'Não entendi!', f: `
Não entendo|Je ne comprends pas|jö nö kõ-prã pa|Non capisco|non ca-PIS-co
Você fala português?|Vous parlez portugais ?|vu par-lê pór-tü-gué|Parla portoghese?|PAR-la por-to-GUE-ze
Você fala inglês?|Vous parlez anglais ?|vu par-lê ã-glé|Parla inglese?|PAR-la in-GLE-ze
Falo um pouco de <francês~italiano>|Je parle un peu français|jö parl ẽ pö frã-ssé|Parlo un po' di italiano|PAR-lo un pó di i-ta-LIA-no
Mais devagar, por favor|Plus lentement, s'il vous plaît|plü lãt-mã, sil vu plé|Più lentamente, per favore|piú len-ta-MEN-te, per fa-VO-re
Você pode repetir?|Vous pouvez répéter ?|vu pu-vê rê-pê-tê|Può ripetere?|puó ri-PÉ-te-re
Como se diz...?|Comment dit-on... ?|kó-mã di-tõ|Come si dice...?|CO-me si DI-tche
O que significa isso?|Qu'est-ce que ça veut dire ?|kés-kö sa vö dir|Che cosa significa?|ke CÓ-za si-NHI-fi-ca
Você pode escrever?|Vous pouvez l'écrire ?|vu pu-vê lê-krir|Può scriverlo?|puó SCRI-ver-lo
Agora entendi|J'ai compris|jê kõ-pri|Ho capito|ó ca-PI-to`,
 tf: 'As consoantes do fim quase nunca são ditas: "comprends pas" soa "kõ-prã pa". E na fala rápida o "ne" some. Você vai ouvir "je comprends pas".',
 ti: 'Em italiano se lê quase tudo como está escrito. Três regras resolvem: "ch" tem som de K, "ce/ci" soam "tche/tchi", e consoante dobrada se demora mais.' },

{ n: 'Quem sou eu', f: `
Eu me chamo...|Je m'appelle...|jö ma-pél|Mi chiamo...|mi KIA-mo
Como você se chama?|Comment vous appelez-vous ?|kó-mã vu-za-plê vu|Come si chiama?|CO-me si KIA-ma
Prazer|Enchanté{/e}|ã-chã-tê|Piacere|pia-TCHE-re
Sou brasileir{o/a}|Je suis {brésilien/brésilienne}|jö süí brê-zi-{liẽ/lién}|Sono brasilian{o/a}|SO-no bra-zi-LIA-n{o/a}
Moro no Brasil|J'habite au Brésil|ja-bit ô brê-zil|Vivo in Brasile|VI-vo in bra-ZI-le
De onde você é?|Vous venez d'où ?|vu vö-nê du|Di dov'è?|di do-VÉ
Estou de férias|Je suis en vacances|jö süí-zã va-kãs|Sono in vacanza|SO-no in va-CAN-tsa
É a minha primeira vez aqui|C'est ma première fois ici|sé ma prö-miér fuá i-ssi|È la mia prima volta qui|é la MI-a PRI-ma VÓL-ta kuí
Estou com a minha família|Je suis avec ma famille|jö süí-za-vék ma fa-mi-iö|Sono con la mia famiglia|SO-no con la MI-a fa-MI-lha
Este é meu amigo|C'est mon ami|sé mõ-na-mi|Questo è il mio amico|KUES-to é il MI-o a-MI-co`,
 tf: 'Repare na ligação: a consoante muda do fim "acorda" quando a próxima palavra começa com vogal. "Vous appelez" vira "vu-zaplê", "mon ami" vira "mõ-nami".',
 ti: '"Sono" é "eu sou" e também "eu estou". E dá para omitir o "io", como no português: "sono brasilian{o/a}". No francês, o "je" é obrigatório.' },

{ n: 'De um a dez', f: `
um|un|ẽ|uno|U-no
dois|deux|dö|due|DU-e
três|trois|truá|tre|tre
quatro|quatre|katr|quattro|KUÁT-tro
cinco|cinq|sẽk|cinque|TCHIN-kue
seis|six|sis|sei|SÉI
sete|sept|sét|sette|SÉT-te
oito|huit|üít|otto|ÓT-to
nove|neuf|nöf|nove|NÓ-ve
dez|dix|dis|dieci|DIÉ-tchi
Quanto? / Quantos?|Combien ?|kõ-biẽ|Quanto?|KUÁN-to`,
 tf: 'Antes de vogal o número se liga: "deux euros" soa "dö-zörô" e "trois euros", "truá-zörô". Treine o ouvido no jogo Quanto custa.',
 ti: 'Nos dedos, a contagem começa pelo polegar, na Itália e na França. Levantar só o indicador para pedir um pode render dois cafés.' },

{ n: 'Eu queria...', f: `
Eu queria...|Je voudrais...|jö vu-dré|Vorrei...|vor-RÉI
Eu queria um café|Je voudrais un café|jö vu-dré ẽ ka-fê|Vorrei un caffè|vor-RÉI un caf-FÉ
Vocês têm...?|Vous avez... ?|vu-za-vê|Avete...?|a-VE-te
Tem Wi-Fi?|Il y a du wifi ?|il-iá dü ui-fi|C'è il Wi-Fi?|tché il uai-fai
Preciso de ajuda|J'ai besoin d'aide|jê bö-zuẽ déd|Ho bisogno di aiuto|ó bi-ZO-nho di a-IU-to
Posso...?|Je peux... ?|jö pö|Posso...?|PÓS-so
Estou procurando o banheiro|Je cherche les toilettes|jö chérch lê tua-lét|Cerco il bagno|TCHER-co il BA-nho
Este aqui, por favor|Ça, s'il vous plaît|sa, sil vu plé|Questo, per favore|KUES-to, per fa-VO-re
Mais um, por favor|Encore un, s'il vous plaît|ã-kór ẽ, sil vu plé|Un altro, per favore|un AL-tro, per fa-VO-re
É só isso|C'est tout|sé tu|È tutto|é TUT-to`,
 tf: '"Je voudrais" seguido da coisa resolve quase todo pedido. Esqueceu o nome? Aponte e diga "ça, s\'il vous plaît".',
 ti: '"Vorrei" seguido da coisa resolve quase todo pedido. Esqueceu o nome? Aponte e diga "questo, per favore".' },

{ n: 'Perguntas que salvam', f: `
Onde fica...?|Où est... ?|u é|Dov'è...?|do-VÉ
Quando?|Quand ?|kã|Quando?|KUÁN-do
Quanto custa?|C'est combien ?|sé kõ-biẽ|Quanto costa?|KUÁN-to CÓS-ta
O que é isto?|Qu'est-ce que c'est ?|kés-kö sé|Che cos'è?|ke co-ZÉ
Quem é?|Qui est-ce ?|ki és|Chi è?|ki é
Por quê?|Pourquoi ?|pur-kuá|Perché?|per-KÊ
Como?|Comment ?|kó-mã|Come?|CO-me
Qual?|Lequel ?|lö-kél|Quale?|KUÁ-le
A que horas?|À quelle heure ?|a kél ör|A che ora?|a ke O-ra
É longe?|C'est loin ?|sé luẽ|È lontano?|é lon-TA-no`,
 tf: 'O jeito mais fácil de perguntar é falar a frase normal e subir a voz no fim: "C\'est loin ?". Na rua todo mundo faz assim.',
 ti: 'Pergunta em italiano é a mesma frase com a voz subindo no fim: "È lontano" vira "È lontano?". Sem palavra extra, igual ao português.' },

{ n: 'No café', f: `
Um café, por favor|Un café, s'il vous plaît|ẽ ka-fê, sil vu plé|Un caffè, per favore|un caf-FÉ, per fa-VO-re
Um café com leite|Un café crème|ẽ ka-fê krém|Un cappuccino|un cap-put-TCHI-no
Um croissant|Un croissant|ẽ kruá-ssã|Un cornetto|un cor-NET-to
Uma água sem gás|Une eau plate|ün ô plat|Un'acqua naturale|un A-kua na-tu-RA-le
Uma água com gás|Une eau gazeuse|ün ô ga-zöz|Un'acqua frizzante|un A-kua frid-DZAN-te
Um suco de laranja|Un jus d'orange|ẽ jü dó-rãj|Una spremuta d'arancia|U-na spre-MU-ta da-RAN-tcha
Para levar|À emporter|a ã-pór-tê|Da portare via|da por-TA-re VI-a
Para tomar aqui|Sur place|sür plas|Da consumare qui|da con-su-MA-re kuí
Com açúcar|Avec du sucre|a-vék dü sükr|Con lo zucchero|con lo DZUK-ke-ro
O que você recomenda?|Qu'est-ce que vous me conseillez ?|kés-kö vu mö kõ-ssé-iê|Che cosa mi consiglia?|ke CÓ-za mi con-SI-lha`,
 tf: '"Un café" é um expresso. Para o café com leite cremoso, peça "un café crème" ou só "un crème".',
 ti: '"Un caffè" é um expresso curtinho. Tomar de pé, "al banco", costuma sair mais barato do que na mesa. E cappuccino, para os italianos, é coisa de manhã.' },

{ n: 'No restaurante', f: `
Uma mesa para dois|Une table pour deux|ün tabl pur dö|Un tavolo per due|un TA-vo-lo per DU-e
Tenho uma reserva|J'ai une réservation|jê ün rê-zér-va-ssiõ|Ho una prenotazione|ó U-na pre-no-ta-TSIO-ne
O cardápio, por favor|La carte, s'il vous plaît|la kart, sil vu plé|Il menù, per favore|il me-NU, per fa-VO-re
Estamos prontos para pedir|Nous sommes prêts à commander|nu sóm pré a kó-mã-dê|Siamo pronti per ordinare|SIA-mo PRON-ti per or-di-NA-re
Qual é o prato do dia?|Quel est le plat du jour ?|kél é lö pla dü jur|Qual è il piatto del giorno?|kua-LÉ il PIÁT-to del DJOR-no
Vou querer...|Je vais prendre...|jö vé prãdr|Prendo...|PRÉN-do
Uma garrafa de água|Une bouteille d'eau|ün bu-téi dô|Una bottiglia d'acqua|U-na bot-TI-lha DA-kua
Uma taça de vinho tinto|Un verre de vin rouge|ẽ vér dö vẽ ruj|Un bicchiere di vino rosso|un bik-KIÉ-re di VI-no ROS-so
Bom apetite!|Bon appétit !|bó-na-pê-ti|Buon appetito!|buón ap-pe-TI-to
Estava uma delícia|C'était délicieux|sê-té dê-li-ssiö|Era tutto buonissimo|É-ra TUT-to buo-NIS-si-mo`,
 tf: '"Une carafe d\'eau" é uma jarra de água da torneira, de graça. E cuidado: "le menu" é a refeição de preço fechado; o cardápio é "la carte".',
 ti: '"Coperto" na conta é uma taxa por pessoa, normal na Itália. A ordem dos pratos: antipasto, primo (massa), secondo (carne ou peixe), dolce. Não precisa pedir todos.' },

{ n: 'Escolher a comida', f: `
Para mim, o frango|Pour moi, le poulet|pur muá, lö pu-lé|Per me, il pollo|per me, il POL-lo
Mal passado|Saignant|sé-nhã|Al sangue|al SAN-gue
Bem passado|Bien cuit|biẽ küí|Ben cotto|bén CÓT-to
Com batata frita|Avec des frites|a-vék dê frit|Con le patatine fritte|con le pa-ta-TI-ne FRIT-te
O peixe|Le poisson|lö puá-ssõ|Il pesce|il PE-che
A salada|La salade|la sa-lad|L'insalata|lin-sa-LA-ta
O queijo|Le fromage|lö fró-maj|Il formaggio|il for-MAD-djo
O pão|Le pain|lö pẽ|Il pane|il PA-ne
A sobremesa|Le dessert|lö dê-ssér|Il dolce|il DOL-tche
De sobremesa, um sorvete|En dessert, une glace|ã dê-ssér, ün glas|Per dolce, un gelato|per DOL-tche, un dje-LA-to`,
 tf: '"Poisson", com dois s, é peixe. "Poison", com um s só, tem som de z e é veneno. Capriche no "ss".',
 ti: 'Pizza com "peperoni" vem com pimentão. Se a ideia é o salame apimentado, peça "alla diavola" ou "salame piccante".' },

{ n: 'Gostos e alergias', f: `
Sou alérgic{o/a} a amendoim|Je suis allergique aux arachides|jö süí-za-lér-jik ô-za-ra-chid|Sono allergic{o/a} alle arachidi|SO-no al-LÉR-dji-c{o/a} AL-le a-RA-ki-di
Não como carne|Je ne mange pas de viande|jö nö mãj pa dö viãd|Non mangio carne|non MAN-djo CAR-ne
Sou vegetarian{o/a}|Je suis {végétarien/végétarienne}|jö süí vê-jê-ta-{riẽ/rién}|Sono vegetarian{o/a}|SO-no ve-dje-ta-RIA-n{o/a}
Sem cebola|Sans oignon|sã-zó-nhõ|Senza cipolla|SÉN-tsa tchi-POL-la
Sem glúten|Sans gluten|sã glü-tén|Senza glutine|SÉN-tsa GLU-ti-ne
Tem leite nisso?|Il y a du lait dedans ?|il-iá dü lé dö-dã|C'è latte dentro?|tché LAT-te DEN-tro
É apimentado?|C'est épicé ?|sé-tê-pi-ssê|È piccante?|é pik-KAN-te
Gosto muito|J'aime beaucoup|jém bô-ku|Mi piace molto|mi PIA-tche MOL-to
Não gosto disso|Je n'aime pas ça|jö ném pa sa|Non mi piace|non mi PIA-tche
Estou com fome|J'ai faim|jê fẽ|Ho fame|ó FA-me
Estou com sede|J'ai soif|jê suáf|Ho sete|ó SE-te`,
 tf: 'A negação abraça o verbo: "je ne mange pas", "je n\'aime pas". E fome e sede se "têm": "j\'ai faim", eu tenho fome.',
 ti: '"Mi piace" é ao pé da letra "me agrada". Para coisas no plural, use "mi piacciono": "mi piacciono i dolci".' },

{ n: 'A conta', f: `
A conta, por favor|L'addition, s'il vous plaît|la-di-ssiõ, sil vu plé|Il conto, per favore|il CON-to, per fa-VO-re
Posso pagar com cartão?|Je peux payer par carte ?|jö pö pé-iê par kart|Posso pagare con la carta?|PÓS-so pa-GA-re con la CAR-ta
Em dinheiro|En espèces|ã-nés-péss|In contanti|in con-TAN-ti
Contas separadas, por favor|Des additions séparées, s'il vous plaît|dê-za-di-ssiõ sê-pa-rê, sil vu plé|Conti separati, per favore|CON-ti se-pa-RA-ti, per fa-VO-re
O serviço está incluído?|Le service est compris ?|lö sér-viss é kõ-pri|Il servizio è incluso?|il ser-VI-tsio é in-CLU-zo
O recibo, por favor|Le reçu, s'il vous plaît|lö rö-ssü, sil vu plé|Lo scontrino, per favore|lo scon-TRI-no, per fa-VO-re
vinte|vingt|vẽ|venti|VEN-ti
trinta|trente|trãt|trenta|TREN-ta
cinquenta|cinquante|sẽ-kãt|cinquanta|tchin-KUÁN-ta
cem|cent|sã|cento|TCHÉN-to
Acho que tem um erro|Je crois qu'il y a une erreur|jö kruá kil-iá ün é-rör|Credo che ci sia un errore|CRE-do ke tchi SI-a un er-RO-re`,
 tf: 'Os números esquisitos: 70 é "soixante-dix" (60+10), 80 é "quatre-vingts" (4 vezes 20) e 90 é "quatre-vingt-dix" (4 vezes 20 + 10).',
 ti: 'As dezenas colam na unidade: 22 é "ventidue". Antes de "uno" e "otto" a vogal cai: 21 "ventuno", 28 "ventotto".' },

{ n: 'Chegada no hotel', f: `
Tenho uma reserva em nome de...|J'ai une réservation au nom de...|jê ün rê-zér-va-ssiõ ô nõ dö|Ho una prenotazione a nome...|ó U-na pre-no-ta-TSIO-ne a NO-me
Aqui está meu passaporte|Voici mon passeport|vuá-ssi mõ pas-pór|Ecco il mio passaporto|ÉK-ko il MI-o pas-sa-PÓR-to
Por duas noites|Pour deux nuits|pur dö nüí|Per due notti|per DU-e NÓT-ti
Um quarto de casal|Une chambre double|ün chãbr dubl|Una camera matrimoniale|U-na CA-me-ra ma-tri-mo-NIA-le
O café da manhã está incluído?|Le petit-déjeuner est compris ?|lö pti dê-jö-nê é kõ-pri|La colazione è inclusa?|la co-la-TSIO-ne é in-CLU-za
A que horas é o café da manhã?|Le petit-déjeuner est à quelle heure ?|lö pti dê-jö-nê é-ta kél ör|A che ora è la colazione?|a ke O-ra é la co-la-TSIO-ne
A que horas é o check-out?|À quelle heure est le check-out ?|a kél ör é lö tchék-aut|A che ora è il check-out?|a ke O-ra é il tchék-aut
Posso deixar minhas malas aqui?|Je peux laisser mes bagages ici ?|jö pö lé-ssê mê ba-gaj i-ssi|Posso lasciare qui i bagagli?|PÓS-so la-CHA-re kuí i ba-GA-lhi
A chave do quarto|La clé de la chambre|la klê dö la chãbr|La chiave della camera|la KIA-ve DEL-la CA-me-ra
Tem elevador?|Il y a un ascenseur ?|il-iá ẽ-na-ssã-ssör|C'è l'ascensore?|tché la-chen-SO-re`,
 tf: 'O térreo se chama "rez-de-chaussée", e o "premier étage" já é um lance de escada acima. No botão do elevador, procure RC ou 0.',
 ti: '"Camera" é quarto, não câmera. E muitas cidades cobram uma taxa por noite, a "tassa di soggiorno", à parte da diária.' },

{ n: 'Problemas no quarto', f: `
O chuveiro não funciona|La douche ne marche pas|la duch nö march pa|La doccia non funziona|la DOT-tcha non fun-TSIO-na
Não tem água quente|Il n'y a pas d'eau chaude|il-niá pa dô chôd|Non c'è acqua calda|non tché A-kua CAL-da
Está muito frio|Il fait très froid|il fé tré fruá|Fa molto freddo|fa MOL-to FRED-do
Está muito quente|Il fait très chaud|il fé tré chô|Fa molto caldo|fa MOL-to CAL-do
O ar-condicionado|La climatisation|la kli-ma-ti-za-ssiõ|L'aria condizionata|LA-ria con-di-tsio-NA-ta
Mais uma toalha, por favor|Encore une serviette, s'il vous plaît|ã-kór ün sér-viét, sil vu plé|Un altro asciugamano, per favore|un AL-tro a-chu-ga-MA-no, per fa-VO-re
Qual é a senha do Wi-Fi?|Quel est le mot de passe du wifi ?|kél é lö mô dö pas dü ui-fi|Qual è la password del Wi-Fi?|kua-LÉ la PÁS-uord del uai-fai
Tem muito barulho|Il y a trop de bruit|il-iá trô dö brüí|C'è troppo rumore|tché TRÓP-po ru-MO-re
Posso trocar de quarto?|Je peux changer de chambre ?|jö pö chã-jê dö chãbr|Posso cambiare camera?|PÓS-so cam-BIA-re CA-me-ra
Perdi a chave|J'ai perdu la clé|jê pér-dü la klê|Ho perso la chiave|ó PÉR-so la KIA-ve`,
 tf: '"Ne marche pas" (não anda) serve para tudo que quebrou: chuveiro, luz, cartão. "Serviette" é toalha e também guardanapo.',
 ti: 'Falso amigo clássico: "caldo" é quente. Na torneira italiana, C é de calda. Se quer água fria, é o F, de fredda.' },

{ n: 'Direita, esquerda, em frente', f: `
Com licença, onde fica a estação?|Excusez-moi, où est la gare ?|êks-kü-zê muá, u é la gar|Mi scusi, dov'è la stazione?|mi SCU-zi, do-VÉ la sta-TSIO-ne
À direita|À droite|a druát|A destra|a DÉS-tra
À esquerda|À gauche|a gôch|A sinistra|a si-NIS-tra
Sempre em frente|Tout droit|tu druá|Sempre dritto|SÉM-pre DRIT-to
Aqui perto|Près d'ici|pré di-ssi|Qui vicino|kuí vi-TCHI-no
Na esquina|Au coin de la rue|ô kuẽ dö la rü|All'angolo|al-LAN-go-lo
A primeira rua|La première rue|la prö-miér rü|La prima strada|la PRI-ma STRA-da
Estou perdid{o/a}|Je suis perdu{/e}|jö süí pér-dü|Mi sono pers{o/a}|mi SO-no PÉR-s{o/a}
Você pode me mostrar no mapa?|Vous pouvez me montrer sur la carte ?|vu pu-vê mö mõ-trê sür la kart|Può mostrarmelo sulla mappa?|puó mos-TRAR-me-lo SUL-la MAP-pa
Dá para ir a pé?|On peut y aller à pied ?|õ pö i a-lê a piê|Ci si può andare a piedi?|tchi si puó an-DA-re a PIÉ-di`,
 tf: 'Um T muda o caminho: "à droite" (druát) é à direita, "tout droit" (druá) é em frente. Na dúvida, confirme com a mão.',
 ti: '"Dritto" é reto, "destra" é direita. Se ouvir "sempre dritto", é só seguir em frente.' },

{ n: 'Metrô e ônibus', f: `
Um bilhete, por favor|Un ticket, s'il vous plaît|ẽ ti-ké, sil vu plé|Un biglietto, per favore|un bi-LHET-to, per fa-VO-re
Onde fica o metrô?|Où est le métro ?|u é lö mê-trô|Dov'è la metro?|do-VÉ la MÉ-tro
Qual linha eu pego?|Je prends quelle ligne ?|jö prã kél linh|Quale linea prendo?|KUÁ-le LI-nea PRÉN-do
Este ônibus vai para o centro?|Ce bus va au centre ?|sö büs va ô sãtr|Questo autobus va in centro?|KUES-to AU-to-bus va in TCHÉN-tro
Onde eu desço?|Je descends où ?|jö dê-ssã u|Dove scendo?|DO-ve CHEN-do
A próxima parada|Le prochain arrêt|lö pró-ché-na-ré|La prossima fermata|la PRÓS-si-ma fer-MA-ta
Preciso trocar de linha?|Il faut changer de ligne ?|il fô chã-jê dö linh|Devo cambiare linea?|DE-vo cam-BIA-re LI-nea
A saída|La sortie|la sór-ti|L'uscita|lu-CHI-ta
A entrada|L'entrée|lã-trê|L'ingresso|lin-GRÉS-so
Onde eu valido o bilhete?|Où est-ce que je valide le ticket ?|u és-kö jö va-lid lö ti-ké|Dove timbro il biglietto?|DO-ve TIM-bro il bi-LHET-to`,
 tf: 'No metrô, siga "Correspondance" para trocar de linha e "Sortie" para sair. Guarde o bilhete até o fim: a fiscalização é comum.',
 ti: 'Bilhete de ônibus muitas vezes se compra antes, na tabacaria ("tabacchi") ou no aplicativo. Ao entrar, valide na maquininha para não levar multa.' },

{ n: 'Viajar de trem', f: `
Um bilhete para <Lyon~Roma>|Un billet pour Lyon|ẽ bi-ié pur liõ|Un biglietto per Roma|un bi-LHET-to per RO-ma
Só ida|Un aller simple|ẽ-na-lê sẽpl|Solo andata|SO-lo an-DA-ta
Ida e volta|Un aller-retour|ẽ-na-lê rö-tur|Andata e ritorno|an-DA-ta e ri-TOR-no
De qual plataforma sai?|Il part de quel quai ?|il par dö kél ké|Da che binario parte?|da ke bi-NA-rio PAR-te
O trem está atrasado?|Le train est en retard ?|lö trẽ é-tã rö-tar|Il treno è in ritardo?|il TRÉ-no é in ri-TAR-do
A que horas sai o trem?|Le train part à quelle heure ?|lö trẽ par a kél ör|A che ora parte il treno?|a ke O-ra PAR-te il TRÉ-no
A que horas chega?|Il arrive à quelle heure ?|il-a-riv a kél ör|A che ora arriva?|a ke O-ra ar-RI-va
Este lugar está livre?|Cette place est libre ?|sét plas é libr|È libero questo posto?|é LI-be-ro KUES-to PÓS-to
Este é o meu lugar|C'est ma place|sé ma plas|Questo è il mio posto|KUES-to é il MI-o PÓS-to
Perdi o trem|J'ai raté le train|jê ra-tê lö trẽ|Ho perso il treno|ó PÉR-so il TRÉ-no`,
 tf: 'No painel da estação, "voie" é a via, o número que você procura. Bilhete de trem é "billet"; o de metrô, "ticket".',
 ti: 'Plataforma é "binario". Bilhete de papel de trem regional precisa ser validado na maquininha antes de embarcar. Isso se chama "timbrare" ou "convalidare".' },

{ n: 'Aeroporto e táxi', f: `
Para este endereço, por favor|À cette adresse, s'il vous plaît|a sét a-dréss, sil vu plé|A questo indirizzo, per favore|a KUES-to in-di-RIT-tso, per fa-VO-re
Quanto custa até o centro?|C'est combien jusqu'au centre ?|sé kõ-biẽ jüs-kô sãtr|Quanto costa fino al centro?|KUÁN-to CÓS-ta FI-no al TCHÉN-tro
Pode parar aqui|Vous pouvez vous arrêter ici|vu pu-vê vu-za-ré-tê i-ssi|Può fermarsi qui|puó fer-MAR-si kuí
Estou com pressa|Je suis pressé{/e}|jö süí pré-ssê|Ho fretta|ó FRET-ta
Minha mala não chegou|Ma valise n'est pas arrivée|ma va-liz né pa-za-ri-vê|La mia valigia non è arrivata|la MI-a va-LI-dja non é ar-ri-VA-ta
Onde eu retiro as malas?|Où est-ce que je récupère les bagages ?|u és-kö jö rê-kü-pér lê ba-gaj|Dove ritiro i bagagli?|DO-ve ri-TI-ro i ba-GA-lhi
O portão de embarque|La porte d'embarquement|la pórt dã-bar-kö-mã|Il gate d'imbarco|il gheit dim-BAR-co
Nada a declarar|Rien à déclarer|riẽ-na dê-kla-rê|Niente da dichiarare|NIÉN-te da di-kia-RA-re
Vou ficar dez dias|Je reste dix jours|jö rést di jur|Resto dieci giorni|RÉS-to DIÉ-tchi DJOR-ni
Estou aqui a turismo|Je suis ici pour le tourisme|jö süí-zi-ssi pur lö tu-rism|Sono qui per turismo|SO-no kuí per tu-RIZ-mo`,
 tf: 'Entre os aeroportos de Paris e a cidade, o táxi oficial tem preço fixo. Pergunte antes: "C\'est le forfait ?"',
 ti: 'Do aeroporto de Roma ao centro, o táxi oficial tem tarifa fixa. Pergunte antes: "C\'è la tariffa fissa?"' },

{ n: 'Horas e dias', f: `
Que horas são?|Quelle heure est-il ?|kél ör é-til|Che ore sono?|ke O-re SO-no
São três horas|Il est trois heures|il é truá-zör|Sono le tre|SO-no le tre
É meio-dia|Il est midi|il é mi-di|È mezzogiorno|é med-dzo-DJOR-no
Às oito e meia|À huit heures et demie|a üí-tör ê dö-mi|Alle otto e mezza|AL-le ÓT-to e MÉD-dza
Hoje|Aujourd'hui|ô-jur-düí|Oggi|ÓD-dji
Amanhã|Demain|dö-mẽ|Domani|do-MA-ni
Ontem|Hier|iér|Ieri|IÉ-ri
Esta noite|Ce soir|sö suar|Stasera|sta-SE-ra
Segunda-feira|Lundi|lẽ-di|Lunedì|lu-ne-DI
Sábado|Samedi|sam-di|Sabato|SA-ba-to
Domingo|Dimanche|di-mãch|Domenica|do-ME-ni-ca`,
 tf: 'Horários de trem e museu usam 24 horas: 14h30 é "quatorze heures trente". A semana: lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche.',
 ti: 'A semana: lunedì, martedì, mercoledì, giovedì, venerdì, sabato, domenica. Placa com "chiuso il lunedì" quer dizer fechado às segundas.' },

{ n: 'Compras', f: `
Só estou olhando|Je regarde seulement|jö rö-gard söl-mã|Sto solo guardando|stó SO-lo guar-DAN-do
Posso experimentar?|Je peux essayer ?|jö pö ê-ssé-iê|Posso provarlo?|PÓS-so pro-VAR-lo
Onde ficam os provadores?|Où sont les cabines ?|u sõ lê ka-bin|Dove sono i camerini?|DO-ve SO-no i ca-me-RI-ni
Tem um tamanho maior?|Vous avez une taille au-dessus ?|vu-za-vê ün tai ô dö-ssü|Avete una taglia più grande?|a-VE-te U-na TA-lha piú GRAN-de
Tem um tamanho menor?|Vous avez une taille en dessous ?|vu-za-vê ün tai ã dö-ssu|Avete una taglia più piccola?|a-VE-te U-na TA-lha piú PIK-ko-la
Tem em outra cor?|Vous l'avez dans une autre couleur ?|vu la-vê dã-zün ôtr ku-lör|C'è in un altro colore?|tché in un AL-tro co-LO-re
É muito caro|C'est trop cher|sé trô chér|È troppo caro|é TRÓP-po CA-ro
Vou levar|Je le prends|jö lö prã|Lo prendo|lo PRÉN-do
Tem desconto?|Il y a une réduction ?|il-iá ün rê-dük-ssiõ|C'è uno sconto?|tché U-no SCON-to
Pode embrulhar para presente?|Vous pouvez faire un paquet cadeau ?|vu pu-vê fér ẽ pa-ké ka-dô|Può farmi un pacchetto regalo?|puó FAR-mi un pak-KET-to re-GA-lo`,
 tf: 'Treino de ouvido: "au-dessus" (dö-ssü, com biquinho) é acima; "en dessous" (dö-ssu) é abaixo. "Soldes" na vitrine é liquidação.',
 ti: 'A numeração de roupa não é a do Brasil, então experimente sempre. "Saldi" na vitrine é liquidação.' },

{ n: 'Mercado e padaria', f: `
Pão, por favor|Du pain, s'il vous plaît|dü pẽ, sil vu plé|Del pane, per favore|del PA-ne, per fa-VO-re
Meio quilo de tomates|Un demi-kilo de tomates|ẽ dmi ki-lô dö tó-mat|Mezzo chilo di pomodori|MÉD-dzo KI-lo di po-mo-DÓ-ri
Um quilo de maçãs|Un kilo de pommes|ẽ ki-lô dö póm|Un chilo di mele|un KI-lo di ME-le
Duas fatias de presunto|Deux tranches de jambon|dö trãch dö jã-bõ|Due fette di prosciutto|DU-e FET-te di pro-CHUT-to
Um pouco mais|Un peu plus|ẽ pö plüs|Un po' di più|un pó di piú
Um pouco menos|Un peu moins|ẽ pö muẽ|Un po' di meno|un pó di ME-no
Assim está bom|C'est bon comme ça|sé bõ kóm sa|Va bene così|va BÉ-ne co-ZI
Uma sacola, por favor|Un sac, s'il vous plaît|ẽ sak, sil vu plé|Un sacchetto, per favore|un sak-KET-to, per fa-VO-re
Posso provar? (comida)|Je peux goûter ?|jö pö gu-tê|Posso assaggiare?|PÓS-so as-sad-DJA-re
É a minha vez|C'est à moi|sé-ta muá|Tocca a me|TOK-ka a me`,
 tf: 'Na feira, quem atende pergunta "Et avec ceci ?" (e o que mais?). Se terminou, responda "C\'est tout, merci".',
 ti: 'Frios se pedem em "etti": "un etto" são 100 gramas. Na feira, deixe o vendedor escolher a fruta em vez de pegar com a mão.' },

{ n: 'Na farmácia', f: `
Não estou me sentindo bem|Je ne me sens pas bien|jö nö mö sã pa biẽ|Non mi sento bene|non mi SÉN-to BÉ-ne
Estou com dor de cabeça|J'ai mal à la tête|jê mal a la tét|Ho mal di testa|ó mal di TÉS-ta
Estou com dor de barriga|J'ai mal au ventre|jê mal ô vãtr|Ho mal di pancia|ó mal di PAN-tcha
Dói aqui|J'ai mal ici|jê mal i-ssi|Mi fa male qui|mi fa MA-le kuí
Estou com febre|J'ai de la fièvre|jê dö la fiévr|Ho la febbre|ó la FÉB-bre
Estou resfriad{o/a}|Je suis enrhumé{/e}|jö süí-zã-rü-mê|Ho il raffreddore|ó il raf-fred-DO-re
Tem algo para tosse?|Vous avez quelque chose contre la toux ?|vu-za-vê kél-kö chôz kõtr la tu|Ha qualcosa per la tosse?|a kual-CÓ-za per la TOS-se
Preciso de um médico|J'ai besoin d'un médecin|jê bö-zuẽ dẽ mêd-ssẽ|Ho bisogno di un medico|ó bi-ZO-nho di un MÉ-di-co
Quantas vezes por dia?|Combien de fois par jour ?|kõ-biẽ dö fuá par jur|Quante volte al giorno?|KUÁN-te VÓL-te al DJOR-no
Precisa de receita?|Il faut une ordonnance ?|il fô ün ór-dó-nãs|Serve la ricetta?|SÉR-ve la ri-TCHET-ta`,
 tf: 'A farmácia tem uma cruz verde na porta. À noite e no domingo, procure a "pharmacie de garde", a de plantão.',
 ti: 'A farmácia tem uma cruz verde na porta. À noite e no domingo, procure a "farmacia di turno". "Ricetta" é receita médica e também de bolo.' },

{ n: 'Emergência', f: `
Socorro!|Au secours !|ô skur|Aiuto!|a-IU-to
Chame uma ambulância!|Appelez une ambulance !|a-plê ün ã-bü-lãs|Chiami un'ambulanza!|KIA-mi un am-bu-LAN-tsa
Chame a polícia!|Appelez la police !|a-plê la pó-liss|Chiami la polizia!|KIA-mi la po-li-TSI-a
Roubaram minha bolsa|On m'a volé mon sac|õ ma vó-lê mõ sak|Mi hanno rubato la borsa|mi AN-no ru-BA-to la BOR-sa
Perdi meu passaporte|J'ai perdu mon passeport|jê pér-dü mõ pas-pór|Ho perso il passaporto|ó PÉR-so il pas-sa-PÓR-to
Perdi meu celular|J'ai perdu mon téléphone|jê pér-dü mõ tê-lê-fón|Ho perso il telefono|ó PÉR-so il te-LÉ-fo-no
Quero registrar uma ocorrência|Je veux porter plainte|jö vö pór-tê plẽt|Voglio fare una denuncia|VÓ-lho FA-re U-na de-NUN-tcha
Onde fica o hospital?|Où est l'hôpital ?|u é lô-pi-tal|Dov'è l'ospedale?|do-VÉ los-pe-DA-le
É urgente|C'est urgent|sé-tür-jã|È urgente|é ur-DJÉN-te
Onde fica o consulado do Brasil?|Où est le consulat du Brésil ?|u é lö kõ-ssü-la dü brê-zil|Dov'è il consolato del Brasile?|do-VÉ il con-so-LA-to del bra-ZI-le
Cuidado!|Attention !|a-tã-ssiõ|Attenzione!|at-ten-TSIO-ne`,
 tf: 'O 112 atende emergências em toda a União Europeia, de graça e de qualquer celular. Na França também existem 15 (médico), 17 (polícia) e 18 (bombeiros).',
 ti: 'O 112 atende emergências em toda a União Europeia, de graça e de qualquer celular. Na Itália também existe o 118 (ambulância).' },

{ n: 'Passeios e museus', f: `
Dois ingressos, por favor|Deux billets, s'il vous plaît|dö bi-ié, sil vu plé|Due biglietti, per favore|DU-e bi-LHET-ti, per fa-VO-re
A que horas abre?|Ça ouvre à quelle heure ?|sa uvr a kél ör|A che ora apre?|a ke O-ra A-pre
A que horas fecha?|Ça ferme à quelle heure ?|sa férm a kél ör|A che ora chiude?|a ke O-ra KIU-de
Tem desconto para estudante?|Il y a un tarif étudiant ?|il-iá ẽ ta-rif ê-tü-diã|C'è lo sconto studenti?|tché lo SCON-to stu-DÉN-ti
Posso tirar fotos?|Je peux prendre des photos ?|jö pö prãdr dê fô-tô|Posso fare foto?|PÓS-so FA-re FÓ-to
Você pode tirar uma foto nossa?|Vous pouvez nous prendre en photo ?|vu pu-vê nu prãdr ã fô-tô|Può farci una foto?|puó FAR-tchi U-na FÓ-to
É muito bonito|C'est très beau|sé tré bô|È bellissimo|é bel-LIS-si-mo
Onde começa a fila?|La queue commence où ?|la kö kó-mãs u|Dove inizia la fila?|DO-ve i-NI-tsia la FI-la
Quanto dura a visita?|La visite dure combien de temps ?|la vi-zit dür kõ-biẽ dö tã|Quanto dura la visita?|KUÁN-to DU-ra la VI-zi-ta
Tem visita guiada?|Il y a une visite guidée ?|il-iá ün vi-zit gui-dê|C'è una visita guidata?|tché U-na VI-zi-ta gui-DA-ta`,
 tf: 'Muitos museus fecham um dia na semana, em geral segunda ou terça. O Louvre fecha às terças. Confira antes de sair do hotel.',
 ti: 'Em igrejas, ombros e joelhos cobertos. E reserve com antecedência os museus mais disputados: "prenotare" é reservar.' },

{ n: 'Falar de mim', f: `
O que você faz da vida?|Vous faites quoi dans la vie ?|vu fét kuá dã la vi|Che lavoro fa?|ke la-VO-ro fa
Trabalho num escritório|Je travaille dans un bureau|jö tra-vai dã-zẽ bü-rô|Lavoro in un ufficio|la-VO-ro in un uf-FI-tcho
Tenho trinta anos|J'ai trente ans|jê trã-tã|Ho trent'anni|ó tren-TAN-ni
Sou casad{o/a}|Je suis marié{/e}|jö süí ma-riê|Sono sposat{o/a}|SO-no spo-ZA-t{o/a}
Sou solteir{o/a}|Je suis célibataire|jö süí sê-li-ba-tér|Sono single|SO-no SIN-gol
Tenho dois filhos|J'ai deux enfants|jê dö-zã-fã|Ho due figli|ó DU-e FI-lhi
Não tenho filhos|Je n'ai pas d'enfants|jö nê pa dã-fã|Non ho figli|non ó FI-lhi
Gosto de viajar|J'aime voyager|jém vuá-ia-jê|Mi piace viaggiare|mi PIA-tche viad-DJA-re
Gosto de música|J'aime la musique|jém la mü-zik|Mi piace la musica|mi PIA-tche la MU-zi-ca
Estou aprendendo <francês~italiano>|J'apprends le français|ja-prã lö frã-ssé|Sto imparando l'italiano|stó im-pa-RAN-do li-ta-LIA-no`,
 tf: 'Idade em francês se "tem", como em português: "j\'ai trente ans". A palavra "ans" não pode faltar.',
 ti: 'Idade em italiano se "tem", como em português: "ho trent\'anni". O "h" de "ho" é mudo.' },

{ n: 'Contar o que fiz', f: `
Visitei o museu|J'ai visité le musée|jê vi-zi-tê lö mü-zê|Ho visitato il museo|ó vi-zi-TA-to il mu-ZÉ-o
Comi muito bem|J'ai très bien mangé|jê tré biẽ mã-jê|Ho mangiato molto bene|ó man-DJA-to MOL-to BÉ-ne
Fui a <Paris~Roma>|Je suis allé{/e} à Paris|jö süí-za-lê a pa-ri|Sono andat{o/a} a Roma|SO-no an-DA-t{o/a} a RO-ma
Cheguei ontem|Je suis arrivé{/e} hier|jö süí-za-ri-vê iér|Sono arrivat{o/a} ieri|SO-no ar-ri-VA-t{o/a} IÉ-ri
Vi o mar|J'ai vu la mer|jê vü la mér|Ho visto il mare|ó VIS-to il MA-re
Comprei lembrancinhas|J'ai acheté des souvenirs|jê ach-tê dê suv-nir|Ho comprato dei souvenir|ó com-PRA-to dei suv-NIR
Gostei muito|J'ai beaucoup aimé|jê bô-ku-pê-mê|Mi è piaciuto molto|mi é pia-TCHU-to MOL-to
Bebi um bom vinho|J'ai bu un bon vin|jê bü ẽ bõ vẽ|Ho bevuto un buon vino|ó be-VU-to un buón VI-no
Ontem choveu|Hier, il a plu|iér, il-a plü|Ieri ha piovuto|IÉ-ri a pio-VU-to
Você já foi ao Brasil?|Vous êtes déjà allé au Brésil ?|vu-zét dê-ja a-lê ô brê-zil|È mai stato in Brasile?|é mai STA-to in bra-ZI-le`,
 tf: 'O passado é "ter" + particípio: "j\'ai mangé". Com ir, chegar e partir, troque por "ser": "je suis allé{/e}", "je suis arrivé{/e}".',
 ti: 'O passado é "ter" + particípio: "ho mangiato". Com ir, chegar e partir, troque por "ser", e o final concorda com você: "sono andat{o/a}".' },

{ n: 'Fazer planos', f: `
Amanhã vou visitar o castelo|Demain, je vais visiter le château|dö-mẽ, jö vé vi-zi-tê lö cha-tô|Domani visito il castello|do-MA-ni VI-zi-to il cas-TÉL-lo
Vamos pegar o trem|On va prendre le train|õ va prãdr lö trẽ|Prendiamo il treno|pren-DIA-mo il TRÉ-no
O que vamos fazer hoje?|On fait quoi aujourd'hui ?|õ fé kuá ô-jur-düí|Che cosa facciamo oggi?|ke CÓ-za fat-TCHA-mo ÓD-dji
Vamos!|On y va !|õ-ni-va|Andiamo!|an-DIA-mo
Vai chover?|Il va pleuvoir ?|il va plö-vuar|Pioverà?|pio-ve-RÁ
Volto amanhã|Je reviens demain|jö rö-viẽ dö-mẽ|Torno domani|TOR-no do-MA-ni
Quero ir à praia|Je veux aller à la plage|jö vö a-lê a la plaj|Voglio andare in spiaggia|VÓ-lho an-DA-re in SPIAD-dja
Vamos ficar três noites|On va rester trois nuits|õ va rés-tê truá nüí|Restiamo tre notti|res-TIA-mo tre NÓT-ti
Vou embora no domingo|Je pars dimanche|jö par di-mãch|Parto domenica|PAR-to do-ME-ni-ca
Nos vemos às sete|On se voit à sept heures|õ sö vuá a sé-tör|Ci vediamo alle sette|tchi ve-DIA-mo AL-le SÉT-te`,
 tf: 'O futuro mais usado é igual ao nosso: "je vais visiter", eu vou visitar. E "on" é o "a gente" deles.',
 ti: 'Para planos próximos basta o presente: "domani visito il castello". Colocou "domani", já virou futuro.' },

{ n: 'Fazer amigos', f: `
Você é daqui?|Tu es d'ici ?|tü é di-ssi|Sei di qui?|SÉI di kuí
Quer beber alguma coisa?|Tu veux boire quelque chose ?|tü vö buar kél-kö chôz|Vuoi bere qualcosa?|vuói BE-re kual-CÓ-za
Saúde! (no brinde)|Santé !|sã-tê|Cin cin!|tchin tchin
Que legal!|C'est génial !|sé jê-nial|Che bello!|ke BÉL-lo
Posso me sentar aqui?|Je peux m'asseoir ici ?|jö pö ma-ssuar i-ssi|Posso sedermi qui?|PÓS-so se-DER-mi kuí
Você tem Instagram?|Tu as Instagram ?|tü a ẽs-ta-gram|Hai Instagram?|ai INS-ta-gram
Qual é o seu número?|C'est quoi ton numéro ?|sé kuá tõ nü-mê-rô|Qual è il tuo numero?|kua-LÉ il TU-o NU-me-ro
Aonde vocês vão hoje à noite?|Vous allez où ce soir ?|vu-za-lê u sö suar|Dove andate stasera?|DO-ve an-DA-te sta-SE-ra
Foi muito bom te conhecer|C'était sympa de te rencontrer|sê-té sẽ-pa dö tö rã-kõ-trê|È stato bello conoscerti|é STA-to BÉL-lo co-NO-cher-ti
Vamos manter contato|On reste en contact|õ rést ã kõ-takt|Restiamo in contatto|res-TIA-mo in con-TAT-to`,
 tf: '"Vous" para desconhecidos e mais velhos; "tu" entre jovens e amigos. Na dúvida, comece com "vous" e espere o convite: "On peut se tutoyer ?"',
 ti: '"Lei" é o tratamento formal, "tu" o de amigos. O convite para mudar é "Possiamo darci del tu". A melhor hora para fazer amigos é a do aperitivo, no fim da tarde.' },

{ n: 'Reservar por telefone', f: `
Alô?|Allô ?|a-lô|Pronto?|PRON-to
Gostaria de reservar uma mesa|Je voudrais réserver une table|jö vu-dré rê-zér-vê ün tabl|Vorrei prenotare un tavolo|vor-RÉI pre-no-TA-re un TA-vo-lo
Para quatro pessoas|Pour quatre personnes|pur katr pér-són|Per quattro persone|per KUÁT-tro per-SO-ne
Hoje à noite, às oito|Ce soir, à vingt heures|sö suar, a vẽ-tör|Stasera, alle otto|sta-SE-ra, AL-le ÓT-to
Você pode soletrar?|Vous pouvez l'épeler ?|vu pu-vê lê-plê|Può fare lo spelling?|puó FA-re lo SPÉL-ling
Um momento, por favor|Un instant, s'il vous plaît|ẽ-nẽs-tã, sil vu plé|Un attimo, per favore|un ÁT-ti-mo, per fa-VO-re
Está lotado?|C'est complet ?|sé kõ-plé|È tutto pieno?|é TUT-to PIÉ-no
Tem lugar para amanhã?|Vous avez de la place pour demain ?|vu-za-vê dö la plas pur dö-mẽ|C'è posto per domani?|tché PÓS-to per do-MA-ni
Quero cancelar minha reserva|Je voudrais annuler ma réservation|jö vu-dré a-nü-lê ma rê-zér-va-ssiõ|Vorrei annullare la prenotazione|vor-RÉI an-nul-LA-re la pre-no-ta-TSIO-ne
Estou ligando para confirmar|J'appelle pour confirmer|ja-pél pur kõ-fir-mê|Chiamo per confermare|KIA-mo per con-fer-MA-re`,
 tf: '"Complet" na porta do hotel ou do restaurante quer dizer lotado. Jantar costuma começar às 19h ou 20h.',
 ti: 'Italiano atende o telefone dizendo "Pronto?". "Tutto esaurito" quer dizer esgotado. Jantar costuma começar às 19h30 ou 20h.' },

{ n: 'Ensaio geral', f: `
Combinado!|Ça marche !|sa march|D'accordo!|dac-CÓR-do
Então...|Alors...|a-lór|Allora...|al-LO-ra
Não sei|Je ne sais pas|jö nö sé pa|Non lo so|non lo só
Sem problema|Pas de problème|pa dö pró-blém|Nessun problema|nes-SUN pro-BLÉ-ma
Com certeza!|Bien sûr !|biẽ sür|Certo!|TCHÉR-to
Talvez|Peut-être|pö-tétr|Forse|FOR-se
Que pena!|Quel dommage !|kél dó-maj|Che peccato!|ke pek-KA-to
Boa viagem!|Bon voyage !|bõ vuá-iaj|Buon viaggio!|buón VIAD-djo
Obrigad{o/a} pela ajuda|Merci pour votre aide|mér-ssi pur vótr éd|Grazie per l'aiuto|GRA-tsie per la-IU-to
Consegui me virar!|Je me suis bien débrouillé{/e} !|jö mö süí biẽ dê-bru-iê|Me la sono cavata!|me la SO-no ca-VA-ta
Até a próxima!|À la prochaine !|a la pró-chén|Alla prossima!|AL-la PRÓS-si-ma`,
 tf: 'Ganhe tempo para pensar como um francês: "alors...", "euh...", "du coup...". Silêncio assusta, enrolação não.',
 ti: 'Ganhe tempo para pensar como um italiano: "allora...", "dunque...", "cioè...". Silêncio assusta, enrolação não.' }
];
