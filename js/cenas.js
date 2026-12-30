/* Elenco. g = gênero; tom = mais aguda (>1) ou mais grave (<1), para quando não há gravação dessa pessoa. O resto é a aparência do boneco. */
const ELENCO = {
  camille:{fr:'Camille',it:'Chiara',g:'f',tom:1.07,pele:'#f3c9a5',cab:'#7a3b1e',est:'coque',cor:'#0f8a7e',baixo:'#2b2a3a'},
  luc:{fr:'Luc',it:'Luca',g:'m',tom:0.94,pele:'#eab98f',cab:'#2d211c',est:'curto',cor:'#f2f0ea',baixo:'#2b2a3a',barba:1,avental:'#33324a'},
  morel:{fr:'Madame Morel',it:'Signora Rossi',g:'f',tom:0.86,pele:'#f0cdb0',cab:'#c9c6cf',est:'chanel',cor:'#7b3f8c',baixo:'#3a2b45',oculos:1,saia:1},
  marc:{fr:'Marc',it:'Marco',g:'m',tom:0.88,pele:'#d99e72',cab:'#1d1a1a',est:'curto',cor:'#ffffff',baixo:'#4b4a55',bigode:1,avental:'#1f6b4a',chapeu:'boina'},
  ines:{fr:'Inès',it:'Ilaria',g:'f',tom:0.97,pele:'#8d5a3a',cab:'#1c1413',est:'cacheado',cor:'#ffffff',baixo:'#27506b',jaleco:1},
  hugo:{fr:'Hugo',it:'Ugo',g:'m',tom:1.05,pele:'#a86f48',cab:'#1c1413',est:'curto',cor:'#ff8a3d',baixo:'#28324f'},
  paul:{fr:'Monsieur Paul',it:'Signor Paolo',g:'m',tom:0.82,pele:'#f0cdb0',cab:'#dcdae0',est:'careca',cor:'#5c6b2f',baixo:'#4a3b2c',oculos:1,bigode:1},
  nadia:{fr:'Nadia',it:'Nadia',g:'f',tom:0.92,pele:'#c98d63',cab:'#15121a',est:'longo',cor:'#b8468f',baixo:'#26324d'},
  theo:{fr:'Théo',it:'Teo',g:'m',tom:1.1,pele:'#efc39c',cab:'#8a4a1f',est:'cacheado',cor:'#2f9e8f',baixo:'#2d3553'},
  lia:{fr:'Lia',it:'Lia',g:'f',tom:1.13,pele:'#c68a5e',cab:'#3a1f16',est:'longo',cor:'#ff6f61',baixo:'#f4e9d8',saia:1},
  alexm:{fr:'Alex',it:'Alex',g:'m',tom:1,pele:'#d9a074',cab:'#2a1b14',est:'curto',cor:'#f7c52b',baixo:'#2c3e66',mochila:1},
  alexf:{fr:'Alex',it:'Alex',g:'f',tom:1.03,pele:'#d9a074',cab:'#2a1b14',est:'longo',cor:'#f7c52b',baixo:'#2c3e66',mochila:1}
};

/* Uma cena por dia. N = a outra pessoa, E = quem estuda. "+coisa" põe um objeto na mão.
   Linha: quem | francês | italiano | português.   @ = nome de quem estuda.   {m/f} = gênero de quem estuda; [m/f] = gênero de quem contracena
   Pergunta: enunciado | certa | errada | errada */
const CENAS = [
{ t:'A vizinha simpática', s:'rua', n:'camille', p:'vizinha', l:`
N|Bonjour !|Buongiorno!|Bom dia!
E|Bonjour ! Ça va ?|Buongiorno! Come va?|Bom dia! Tudo bem?
N|Très bien, merci. Et vous ?|Molto bene, grazie. E Lei?|Muito bem, obrigad[o/a]. E você?
E|Ça va bien, merci.|Bene, grazie.|Tudo bem, obrigad{o/a}.
N|Bonne journée !|Buona giornata!|Tenha um bom dia!
E|Merci, au revoir !|Grazie, arrivederci!|Obrigad{o/a}, até logo!`, q:`
Em que parte do dia eles se encontram?|Durante o dia|Na hora de dormir|De madrugada
Como a vizinha está?|Muito bem|Cansada|Com pressa` },
{ t:'Esbarrão na calçada', s:'rua', n:'paul', p:'senhor na rua', l:`
E|Oh ! Pardon, [monsieur/madame] !|Oh! Mi scusi, signor[e/a]!|Oh! Desculpe, senhor[/a]!
N|Pas de problème.|Nessun problema.|Sem problema.
E|Je suis vraiment désolé{/e}.|Mi dispiace molto.|Sinto muito mesmo.
N|Ça va, ça va. Merci.|Va bene, va bene. Grazie.|Está tudo bem. Obrigad[o/a].
E|De rien. Bonne journée !|Prego. Buona giornata!|De nada. Tenha um bom dia!
N|Merci, bonne journée !|Grazie, buona giornata!|Obrigad[o/a], um bom dia!`, q:`
O que aconteceu?|Alguém esbarrou e pediu desculpas|Alguém perdeu a carteira|Alguém pediu informação
Como o senhor reagiu?|Com calma, sem problema|Ficou bravo|Chamou a polícia` },
{ t:'Rápido demais', s:'rua', n:'nadia', p:'pedestre', l:`
E|Excusez-moi, vous parlez portugais ?|Mi scusi, parla portoghese?|Com licença, você fala português?
N|Non, désolé[/e]. Seulement français.|No, mi dispiace. Solo italiano.|Não, desculpe. Só <francês~italiano>.
E|Je parle un peu français.|Parlo un po' di italiano.|Falo um pouco de <francês~italiano>.
N|Très bien ! Vous cherchez quelque chose ?|Molto bene! Cerca qualcosa?|Muito bem! Está procurando alguma coisa?
E|Plus lentement, s'il vous plaît.|Più lentamente, per favore.|Mais devagar, por favor.
N|Vous... cherchez... quelque chose ?|Cerca... qualcosa?|Está... procurando... alguma coisa?
E|Ah, j'ai compris ! Oui, le métro.|Ah, ho capito! Sì, la metro.|Ah, agora entendi! Sim, o metrô.`, q:`
Que língua a pedestre fala?|Só a língua do país dela|Português|Inglês
Por que ela repete a pergunta?|Porque falou rápido demais|Porque havia barulho|Porque mudou de assunto
O que o turista procura?|O metrô|O hotel|Um restaurante` },
{ t:'Prazer em conhecer', s:'cafe', n:'theo', p:'cliente do café', l:`
N|Bonjour ! Comment vous appelez-vous ?|Buongiorno! Come si chiama?|Olá! Como você se chama?
E|Je m'appelle @. Et vous ?|Mi chiamo @. E Lei?|Eu me chamo @. E você?
N|Moi, c'est Théo. Enchanté !|Io sono Teo. Piacere!|Eu sou o Teo. Prazer!
E|Enchanté{/e} ! Je suis {brésilien/brésilienne}.|Piacere! Sono brasilian{o/a}.|Prazer! Sou brasileir{o/a}.
N|Super ! Vous êtes en vacances ?|Che bello! È in vacanza?|Que legal! Está de férias?
E|Oui, je suis en vacances avec ma famille.|Sì, sono in vacanza con la mia famiglia.|Sim, estou de férias com a minha família.`, q:`
O que os dois estão fazendo?|Se apresentando|Pedindo a conta|Se despedindo
Com quem o turista viaja?|Com a família|Sozinho|Com colegas de trabalho` },
{ t:'Três croissants e dois cafés', s:'cafe', n:'luc', p:'atendente', l:`
N|Bonjour ! Combien de croissants ?|Buongiorno! Quanti cornetti?|Bom dia! Quantos croissants?
E|Trois, s'il vous plaît.|Tre, per favore.|Três, por favor.
N|Et combien de cafés ?|E quanti caffè?|E quantos cafés?
E|Deux cafés.|Due caffè.|Dois cafés.
N+cafe|Ça fait neuf euros.|Sono nove euro.|São nove euros.
E|Voilà dix euros.|Ecco dieci euro.|Aqui estão dez euros.
N|Et voilà un euro. Merci !|Ed ecco un euro di resto. Grazie!|E aqui está um euro de troco. Obrigad[o/a]!`, q:`
Quantos croissants foram pedidos?|Três|Dois|Cinco
Quanto deu a conta?|Nove euros|Dez euros|Seis euros
Quanto veio de troco?|Um euro|Dois euros|Nenhum` },
{ t:'Preciso de um banheiro', s:'cafe', n:'luc', p:'garçom', l:`
E|Bonjour ! Je cherche les toilettes.|Buongiorno! Cerco il bagno.|Bom dia! Estou procurando o banheiro.
N|C'est pour les clients, désolé[/e].|È per i clienti, mi dispiace.|É só para clientes, desculpe.
E|D'accord. Je voudrais un café.|Va bene. Vorrei un caffè.|Está bem. Eu queria um café.
N|Parfait. C'est tout ?|Perfetto. È tutto?|Perfeito. É só isso?
E|Oui, c'est tout. Il y a du wifi ?|Sì, è tutto. C'è il Wi-Fi?|Sim, é só isso. Tem Wi-Fi?
N+cafe|Oui. Et les toilettes sont là, à droite.|Sì. E il bagno è lì, a destra.|Tem. E o banheiro é ali, à direita.`, q:`
Por que o turista pede um café?|Porque o banheiro é só para clientes|Porque está com sono|Porque o garçom ofereceu
Onde fica o banheiro?|À direita|No andar de cima|Do lado de fora` },
{ t:'O que é isto?', s:'mercado', n:'marc', p:'vendedor', l:`
E|Bonjour ! Qu'est-ce que c'est ?|Buongiorno! Che cos'è?|Bom dia! O que é isto?
N|C'est un fromage de la région.|È un formaggio della regione.|É um queijo da região.
E|C'est combien ?|Quanto costa?|Quanto custa?
N|Cinq euros. Vous voulez goûter ?|Cinque euro. Vuole assaggiare?|Cinco euros. Quer provar?
E|Oui, merci ! Pourquoi il est bleu ?|Sì, grazie! Perché è blu?|Quero, obrigad{o/a}! Por que ele é azul?
N+pao|C'est normal, c'est du fromage bleu !|È normale, è un formaggio blu!|É normal, é um queijo azul!`, q:`
O que o turista descobre na barraca?|Um queijo da região|Um pão doce|Uma fruta diferente
O que ele estranha?|A cor azul|O preço|O tamanho` },
{ t:'Café da manhã no balcão', s:'cafe', n:'camille', p:'atendente', l:`
N|Bonjour ! Vous désirez ?|Buongiorno! Cosa desidera?|Bom dia! O que deseja?
E|Un café crème et un croissant, s'il vous plaît.|Un cappuccino e un cornetto, per favore.|Um café com leite e um croissant, por favor.
N|Sur place ou à emporter ?|Da consumare qui o da portare via?|Para tomar aqui ou para levar?
E|Sur place, merci.|Da consumare qui, grazie.|Para tomar aqui, obrigad{o/a}.
N|Autre chose ?|Altro?|Mais alguma coisa?
E|Une eau plate, s'il vous plaît.|Un'acqua naturale, per favore.|Uma água sem gás, por favor.
N+cafe|Voilà ! Ça fait huit euros.|Ecco! Sono otto euro.|Aqui está! São oito euros.`, q:`
O pedido é para levar?|Não, é para tomar ali mesmo|Sim, para levar|O turista não decidiu
O que foi pedido por último?|Uma água sem gás|Um suco|Mais um café` },
{ t:'Mesa para dois', s:'resto', n:'luc', p:'garçom', l:`
N|Bonsoir ! Vous avez une réservation ?|Buonasera! Ha una prenotazione?|Boa noite! Tem reserva?
E|Non. Une table pour deux, s'il vous plaît.|No. Un tavolo per due, per favore.|Não. Uma mesa para dois, por favor.
N|Bien sûr. Par ici.|Certo. Da questa parte.|Claro. Por aqui.
E|La carte, s'il vous plaît.|Il menù, per favore.|O cardápio, por favor.
N|Voilà. Et pour boire ?|Ecco. E da bere?|Aqui está. E para beber?
E|Un verre de vin rouge.|Un bicchiere di vino rosso.|Uma taça de vinho tinto.
N+vinho|Très bien. Bon appétit !|Benissimo. Buon appetito!|Muito bem. Bom apetite!`, q:`
O turista tinha reserva?|Não|Sim, para dois|Sim, mas no dia errado
O que ele pediu para beber?|Vinho tinto|Água|Vinho branco` },
{ t:'Frango ou peixe?', s:'resto', n:'nadia', p:'garçonete', l:`
N|Vous êtes prêt{/e} à commander ?|È pront{o/a} per ordinare?|Já quer pedir?
E|Oui. Quel est le plat du jour ?|Sì. Qual è il piatto del giorno?|Sim. Qual é o prato do dia?
N|Le poisson avec une salade.|Il pesce con l'insalata.|O peixe com salada.
E|Pour moi, le poulet avec des frites.|Per me, il pollo con le patatine fritte.|Para mim, o frango com batata frita.
N|Et comme dessert ?|E come dolce?|E de sobremesa?
E|Une glace, s'il vous plaît.|Un gelato, per favore.|Um sorvete, por favor.`, q:`
Qual era o prato do dia?|Peixe com salada|Frango com batata frita|Carne mal passada
O que o turista escolheu?|Frango com batata frita|O prato do dia|Só a sobremesa` },
{ t:'Alergia é coisa séria', s:'resto', n:'marc', p:'cozinheiro', l:`
N|Bonjour ! Vous aimez les gâteaux ?|Buongiorno! Le piacciono le torte?|Bom dia! Você gosta de bolo?
E|Oui ! Mais je suis allergique aux arachides.|Sì! Ma sono allergic{o/a} alle arachidi.|Gosto! Mas sou alérgic{o/a} a amendoim.
N|D'accord. Pas d'arachides ici.|Va bene. Qui non ci sono arachidi.|Certo. Aqui não tem amendoim.
E|Il y a du lait dedans ?|C'è latte dentro?|Tem leite nisso?
N|Oui, un peu. C'est un problème ?|Sì, un po'. È un problema?|Tem, um pouco. É um problema?
E|Non, j'aime beaucoup le lait !|No, mi piace molto il latte!|Não, eu gosto muito de leite!`, q:`
A que o turista é alérgico?|Amendoim|Leite|Glúten
Ele pode comer o bolo?|Pode, não tem amendoim|Não, porque tem leite|Não, porque tem glúten` },
{ t:'Tem um erro na conta', s:'resto', n:'luc', p:'garçom', l:`
E|L'addition, s'il vous plaît.|Il conto, per favore.|A conta, por favor.
N+conta|Voilà. Ça fait cinquante euros.|Ecco. Sono cinquanta euro.|Aqui está. São cinquenta euros.
E|Je crois qu'il y a une erreur.|Credo che ci sia un errore.|Acho que tem um erro.
N|Ah oui, pardon ! Trente euros.|Ah sì, mi scusi! Trenta euro.|Ah, é, desculpe! Trinta euros.
E|Je peux payer par carte ?|Posso pagare con la carta?|Posso pagar com cartão?
N|Bien sûr. Merci et bonne soirée !|Certo. Grazie e buona serata!|Claro. Obrigad[o/a] e boa noite!`, q:`
Qual era o valor certo?|Trinta euros|Cinquenta euros|Treze euros
Como o turista pagou?|Com cartão|Em dinheiro|Dividiu a conta` },
{ t:'Check-in no hotel', s:'hotel', n:'morel', p:'recepcionista', l:`
N|Bonsoir et bienvenue !|Buonasera e benvenut{o/a}!|Boa noite e bem-vind{o/a}!
E|Bonsoir. J'ai une réservation au nom de @.|Buonasera. Ho una prenotazione a nome @.|Boa noite. Tenho uma reserva em nome de @.
N|Votre passeport, s'il vous plaît.|Il passaporto, per favore.|O passaporte, por favor.
E|Voici mon passeport.|Ecco il mio passaporto.|Aqui está meu passaporte.
N+chave|Merci. Chambre dix, au premier étage.|Grazie. Camera dieci, al primo piano.|Obrigad[o/a]. Quarto dez, no primeiro andar.
E|Le petit-déjeuner est à quelle heure ?|A che ora è la colazione?|A que horas é o café da manhã?
N|De sept heures à dix heures.|Dalle sette alle dieci.|Das sete às dez.`, q:`
Qual é o número do quarto?|Dez|Sete|Um
Até que horas dá para tomar café?|Até as dez|Até as sete|Até o meio-dia` },
{ t:'Banho gelado', s:'hotel', n:'hugo', p:'recepcionista', l:`
E|Bonjour. La douche ne marche pas.|Buongiorno. La doccia non funziona.|Bom dia. O chuveiro não funciona.
N|Oh, désolé[/e] ! Quel est le problème ?|Oh, mi dispiace! Qual è il problema?|Ah, desculpe! Qual é o problema?
E|Il n'y a pas d'eau chaude.|Non c'è acqua calda.|Não tem água quente.
N|Vous voulez changer de chambre ?|Vuole cambiare camera?|Quer trocar de quarto?
E|Oui, s'il vous plaît. Il fait très froid !|Sì, per favore. Fa molto freddo!|Quero, por favor. Está muito frio!
N+chave|Voilà la clé. Chambre vingt.|Ecco la chiave. Camera venti.|Aqui está a chave. Quarto vinte.`, q:`
Qual é o problema?|Não tem água quente|A chave sumiu|Tem muito barulho
Como resolvem?|Trocando de quarto|Chamando o técnico|Devolvendo o dinheiro` },
{ t:'Onde fica a estação?', s:'rua', n:'paul', p:'morador', l:`
E+mapa|Excusez-moi, où est la gare ?|Mi scusi, dov'è la stazione?|Com licença, onde fica a estação?
N|Tout droit, puis à gauche.|Sempre dritto, poi a sinistra.|Sempre em frente, depois à esquerda.
E|On peut y aller à pied ?|Ci si può andare a piedi?|Dá para ir a pé?
N|Oui, c'est tout près. Dix minutes.|Sì, è vicinissimo. Dieci minuti.|Dá, é bem perto. Dez minutos.
E|Tout droit, puis à gauche. Merci beaucoup !|Sempre dritto, poi a sinistra. Grazie mille!|Em frente, depois à esquerda. Muito obrigad{o/a}!
N|De rien. Bon voyage !|Prego. Buon viaggio!|De nada. Boa viagem!`, q:`
Qual é o caminho?|Em frente e depois à esquerda|Em frente e depois à direita|A primeira rua à direita
Quanto tempo leva a pé?|Dez minutos|Dois minutos|Meia hora` },
{ t:'Que linha eu pego?', s:'estacao', n:'ines', p:'funcionária do metrô', l:`
E|Bonjour. Un ticket, s'il vous plaît.|Buongiorno. Un biglietto, per favore.|Bom dia. Um bilhete, por favor.
N+bilhete|Voilà. Vous allez où ?|Ecco. Dove va?|Aqui está. Para onde você vai?
E|Au centre. Je prends quelle ligne ?|In centro. Quale linea prendo?|Para o centro. Qual linha eu pego?
N|La ligne quatre.|La linea quattro.|A linha quatro.
E|Je descends où ?|Dove scendo?|Onde eu desço?
N|Au troisième arrêt.|Alla terza fermata.|Na terceira parada.
E|Merci beaucoup !|Grazie mille!|Muito obrigad{o/a}!`, q:`
Qual linha vai para o centro?|A quatro|A três|A quatorze
Onde o turista precisa descer?|Na terceira parada|Na próxima|Na última` },
{ t:'Ida e volta', s:'estacao', n:'hugo', p:'bilheteiro', l:`
E|Bonjour. Un billet pour Lyon, s'il vous plaît.|Buongiorno. Un biglietto per Roma, per favore.|Bom dia. Um bilhete para <Lyon~Roma>, por favor.
N|Aller simple ou aller-retour ?|Solo andata o andata e ritorno?|Só ida ou ida e volta?
E|Un aller-retour. À quelle heure part le train ?|Andata e ritorno. A che ora parte il treno?|Ida e volta. A que horas sai o trem?
N+bilhete|À neuf heures. Ça fait soixante euros.|Alle nove. Sono sessanta euro.|Às nove. São sessenta euros.
E|Il part de quel quai ?|Da che binario parte?|De qual plataforma sai?
N|Du quai numéro cinq.|Dal binario cinque.|Da plataforma cinco.`, q:`
Que tipo de bilhete é?|Ida e volta|Só ida|Passe do dia
De onde sai o trem?|Da plataforma cinco|Da plataforma nove|Ainda não se sabe` },
{ t:'Chegada no aeroporto', s:'aero', n:'nadia', p:'agente de imigração', l:`
N|Bonjour. Votre passeport, s'il vous plaît.|Buongiorno. Il passaporto, per favore.|Bom dia. O passaporte, por favor.
E|Voici mon passeport.|Ecco il mio passaporto.|Aqui está meu passaporte.
N|Pourquoi êtes-vous ici ?|Perché è qui?|Por que você está aqui?
E|Je suis ici pour le tourisme.|Sono qui per turismo.|Estou aqui a turismo.
N|Combien de jours ?|Quanti giorni?|Quantos dias?
E|Je reste dix jours.|Resto dieci giorni.|Vou ficar dez dias.
N|Bienvenue et bon séjour !|Benvenut{o/a} e buon soggiorno!|Bem-vind{o/a} e boa estadia!`, q:`
Qual é o motivo da viagem?|Turismo|Trabalho|Estudo
Quanto tempo o turista vai ficar?|Dez dias|Dois dias|Um mês` },
{ t:'Encontro marcado', s:'rua', n:'camille', p:'amiga', l:`
N|On se voit ce soir ?|Ci vediamo stasera?|A gente se vê hoje à noite?
E|Oui ! À quelle heure ?|Sì! A che ora?|Sim! A que horas?
N|À huit heures et demie, devant le café.|Alle otto e mezza, davanti al bar.|Às oito e meia, em frente ao café.
E|Quelle heure est-il maintenant ?|Che ore sono adesso?|Que horas são agora?
N|Il est trois heures.|Sono le tre.|São três horas.
E|Parfait. À ce soir !|Perfetto. A stasera!|Perfeito. Até de noite!`, q:`
A que horas é o encontro?|Às oito e meia|Às três|Às oito
Onde eles vão se encontrar?|Em frente ao café|Na estação|No hotel` },
{ t:'Um tamanho maior', s:'loja', n:'camille', p:'vendedora', l:`
N|Bonjour ! Je peux vous aider ?|Buongiorno! Posso aiutarLa?|Bom dia! Posso ajudar?
E|Je regarde seulement, merci.|Sto solo guardando, grazie.|Só estou olhando, obrigad{o/a}.
N|D'accord. Il y a une réduction aujourd'hui !|Va bene. Oggi c'è uno sconto!|Está bem. Hoje tem desconto!
E|Ah ! Je peux essayer cette veste ?|Ah! Posso provare questa giacca?|Ah! Posso experimentar esta jaqueta?
N|Bien sûr. Elle est petite ?|Certo. È piccola?|Claro. Ficou pequena?
E|Oui. Vous avez une taille au-dessus ?|Sì. Avete una taglia più grande?|Ficou. Tem um tamanho maior?
N+sacola|Voilà ! Elle est parfaite.|Ecco! È perfetta.|Aqui está! Ficou perfeita.`, q:`
O que faz o turista mudar de ideia?|O desconto|A vitrine|A cor da jaqueta
Qual foi o problema com a jaqueta?|Ficou pequena|Era cara|Tinha um defeito` },
{ t:'De quem é a vez?', s:'mercado', n:'marc', p:'feirante', l:`
N|Bonjour ! C'est à qui ?|Buongiorno! A chi tocca?|Bom dia! De quem é a vez?
E|C'est à moi. Un kilo de pommes, s'il vous plaît.|Tocca a me. Un chilo di mele, per favore.|É a minha. Um quilo de maçãs, por favor.
N+sacola|Voilà. Et avec ceci ?|Ecco. Altro?|Aqui está. Mais alguma coisa?
E|Deux tranches de jambon.|Due fette di prosciutto.|Duas fatias de presunto.
N|Comme ça ?|Così?|Assim?
E|C'est bon comme ça, merci.|Va bene così, grazie.|Assim está bom, obrigad{o/a}.
N|Ça fait sept euros.|Sono sette euro.|São sete euros.`, q:`
O que foi comprado?|Maçãs e presunto|Tomates e queijo|Pão e maçãs
Quanto deu?|Sete euros|Seis euros|Dezesseis euros` },
{ t:'Dor de cabeça', s:'farmacia', n:'ines', p:'farmacêutica', l:`
E|Bonjour. Je ne me sens pas bien.|Buongiorno. Non mi sento bene.|Bom dia. Não estou me sentindo bem.
N|Qu'est-ce que vous avez ?|Che cosa ha?|O que você tem?
E|J'ai mal à la tête et j'ai de la fièvre.|Ho mal di testa e ho la febbre.|Estou com dor de cabeça e com febre.
N+remedio|Prenez ce médicament.|Prenda questa medicina.|Tome este remédio.
E|Combien de fois par jour ?|Quante volte al giorno?|Quantas vezes por dia?
N|Trois fois par jour, avec de l'eau.|Tre volte al giorno, con acqua.|Três vezes por dia, com água.`, q:`
Quais são os sintomas?|Dor de cabeça e febre|Dor de barriga|Tosse e resfriado
Como tomar o remédio?|Três vezes ao dia, com água|Uma vez, antes de dormir|Duas vezes, com leite` },
{ t:'Roubaram minha bolsa', s:'rua', n:'hugo', p:'policial', l:`
E|S'il vous plaît, j'ai besoin d'aide !|Per favore, ho bisogno di aiuto!|Por favor, preciso de ajuda!
N|Calmez-vous. Qu'est-ce qui se passe ?|Si calmi. Che cosa succede?|Calma. O que está acontecendo?
E|On m'a volé mon sac !|Mi hanno rubato la borsa!|Roubaram minha bolsa!
N|Où et quand ?|Dove e quando?|Onde e quando?
E|Dans le métro, ce matin.|Nella metro, stamattina.|No metrô, hoje de manhã.
N|Il y a le passeport dedans ?|C'è il passaporto dentro?|O passaporte está dentro?
E|Oui. Où est le consulat du Brésil ?|Sì. Dov'è il consolato del Brasile?|Está. Onde fica o consulado do Brasil?`, q:`
Onde aconteceu o roubo?|No metrô|No hotel|Na praia
O que piora a situação?|O passaporte estava na bolsa|O celular quebrou|O trem já saiu` },
{ t:'Na porta do museu', s:'museu', n:'paul', p:'funcionário do museu', l:`
E|Bonjour. Deux billets, s'il vous plaît.|Buongiorno. Due biglietti, per favore.|Bom dia. Dois ingressos, por favor.
N+bilhete|Voilà. Vingt-quatre euros.|Ecco. Ventiquattro euro.|Aqui está. Vinte e quatro euros.
E|Ça ferme à quelle heure ?|A che ora chiude?|A que horas fecha?
N|À six heures.|Alle sei.|Às seis.
E|Je peux prendre des photos ?|Posso fare foto?|Posso tirar fotos?
N|Oui, mais sans flash.|Sì, ma senza flash.|Pode, mas sem flash.`, q:`
A que horas o museu fecha?|Às seis|Às dez|Às quatro
Qual é a regra das fotos?|Pode, mas sem flash|É proibido fotografar|Só com autorização` },
{ t:'Conversa no trem', s:'trem', n:'morel', p:'passageira', l:`
N|Vous êtes d'ici ?|Lei è di qui?|Você é daqui?
E|Non, je suis {brésilien/brésilienne}.|No, sono brasilian{o/a}.|Não, sou brasileir{o/a}.
N|Vous parlez très bien ! Vous faites quoi dans la vie ?|Parla molto bene! Che lavoro fa?|Você fala muito bem! O que você faz da vida?
E|Je travaille dans un bureau.|Lavoro in un ufficio.|Trabalho num escritório.
N|Et vous aimez voyager ?|E Le piace viaggiare?|E gosta de viajar?
E|Oui, j'aime beaucoup voyager !|Sì, mi piace molto viaggiare!|Sim, gosto muito de viajar!`, q:`
O que a passageira elogia?|O jeito como o turista fala|A roupa|A mala
Onde o turista trabalha?|Num escritório|Numa escola|Num hospital` },
{ t:'Como foi ontem?', s:'cafe', n:'theo', p:'amigo', l:`
N|Alors, c'était bien hier ?|Allora, com'è andata ieri?|E aí, como foi ontem?
E|Oui ! J'ai visité le musée.|Bene! Ho visitato il museo.|Foi bom! Visitei o museu.
N|Et après ?|E dopo?|E depois?
E|J'ai mangé et j'ai bu un bon vin.|Ho mangiato e ho bevuto un buon vino.|Comi e bebi um bom vinho.
N|Mais hier, il a plu !|Ma ieri ha piovuto!|Mas ontem choveu!
E|Oui, mais j'ai beaucoup aimé.|Sì, ma mi è piaciuto molto.|Sim, mas gostei muito.`, q:`
O que o turista fez ontem?|Visitou o museu, comeu e bebeu vinho|Foi à praia|Ficou no hotel
Como estava o tempo?|Choveu|Fez muito calor|Nevou` },
{ t:'Praia ou castelo?', s:'hotel', n:'nadia', p:'amiga de viagem', l:`
N|On fait quoi demain ?|Che cosa facciamo domani?|O que vamos fazer amanhã?
E|Je veux aller à la plage.|Voglio andare in spiaggia.|Quero ir à praia.
N|Il va pleuvoir demain !|Domani piove!|Amanhã vai chover!
E|Alors, on va visiter le château.|Allora visitiamo il castello.|Então vamos visitar o castelo.
N|Bonne idée ! On prend le train ?|Buona idea! Prendiamo il treno?|Boa ideia! Vamos de trem?
E|Oui. On se voit à sept heures !|Sì. Ci vediamo alle sette!|Vamos. Nos vemos às sete!`, q:`
Por que desistem da praia?|Porque vai chover|Porque é longe|Porque é caro
Qual é o plano final?|Ir de trem ao castelo|Dormir até tarde|Alugar um carro` },
{ t:'Novos amigos', s:'bar', n:'theo', p:'cara do bar', l:`
E|Salut ! Je peux m'asseoir ici ?|Ciao! Posso sedermi qui?|Oi! Posso me sentar aqui?
N|Bien sûr ! Tu veux boire quelque chose ?|Certo! Vuoi bere qualcosa?|Claro! Quer beber alguma coisa?
E+vinho|Un verre de vin rouge. Tu es d'ici ?|Un bicchiere di vino rosso. Sei di qui?|Uma taça de vinho tinto. Você é daqui?
N+vinho|Oui. Et toi ?|Sì. E tu?|Sou. E você?
E|Je suis {brésilien/brésilienne}. Santé !|Sono brasilian{o/a}. Cin cin!|Sou brasileir{o/a}. Saúde!
N|Santé ! Tu as Instagram ?|Cin cin! Hai Instagram?|Saúde! Você tem Instagram?
E|Oui ! On reste en contact.|Sì! Restiamo in contatto.|Tenho! Vamos manter contato.`, q:`
Onde eles estão?|Num bar|Num museu|Numa farmácia
Como combinam de se falar depois?|Pelo Instagram|Por carta|Pelo telefone do hotel` },
{ t:'Alô, é do restaurante?', s:'fone', n:'luc', p:'dono do restaurante', l:`
N+celular|Allô, restaurant Chez Luc, bonsoir !|Pronto, ristorante Da Luca, buonasera!|Alô, restaurante do Luca, boa noite!
E+celular|Bonsoir. Je voudrais réserver une table.|Buonasera. Vorrei prenotare un tavolo.|Boa noite. Gostaria de reservar uma mesa.
N|Oui, pour combien de personnes ?|Sì, per quante persone?|Pois não, para quantas pessoas?
E|Pour quatre personnes, demain soir.|Per quattro persone, domani sera.|Para quatro pessoas, amanhã à noite.
N|À quelle heure ?|A che ora?|A que horas?
E|À vingt heures, au nom de @.|Alle otto, a nome @.|Às oito, em nome de @.
N|C'est noté. À demain !|Perfetto. A domani!|Anotado. Até amanhã!`, q:`
Para quando é a reserva?|Amanhã à noite|Hoje à noite|Sábado no almoço
Para quantas pessoas?|Quatro|Oito|Duas` },
{ t:'Hora de ir embora', s:'aero', n:'camille', p:'amiga que ficou', l:`
N|Alors, tu pars aujourd'hui ?|Allora, parti oggi?|Então, você vai embora hoje?
E|Oui, quel dommage !|Sì, che peccato!|Vou, que pena!
N|Tu parles très bien maintenant !|Adesso parli molto bene!|Agora você fala muito bem!
E|Merci ! Je me suis bien débrouillé{/e} !|Grazie! Me la sono cavata!|Obrigad{o/a}! Consegui me virar!
N|Tu reviens quand ?|Quando torni?|Quando você volta?
E|Je ne sais pas. Bientôt, peut-être !|Non lo so. Presto, forse!|Não sei. Logo, talvez!
N|Bon voyage ! À la prochaine !|Buon viaggio! Alla prossima!|Boa viagem! Até a próxima!
E|Merci pour tout ! À la prochaine !|Grazie di tutto! Alla prossima!|Obrigad{o/a} por tudo! Até a próxima!`, q:`
O que a amiga elogia?|Como o turista fala bem|A roupa nova|As fotos da viagem
Quando ele volta?|Ainda não sabe|Na semana que vem|Nunca mais` }
];

/* Novelinha do Cinema. A e B são os atores indicados em a / b. */
const NOVELA = [
{ t:'A mala trocada', s:'aero', a:'lia', b:'theo', r:'Dois desconhecidos disputam uma mala na esteira.', l:`
B|Excusez-moi ! C'est ma valise.|Mi scusi! Questa è la mia valigia.|Com licença! Essa é a minha mala.
A+mala|Non, c'est ma valise.|No, è la mia valigia.|Não, é a minha mala.
B|Regardez : il y a mon nom, ici.|Guardi: c'è il mio nome, qui.|Olhe: tem o meu nome aqui.
A|Oh non ! Je suis désolée !|Oh no! Mi dispiace!|Ai, não! Sinto muito!
B|Pas de problème. Et votre valise ?|Nessun problema. E la Sua valigia?|Sem problema. E a sua mala?
A|Elle n'est pas arrivée...|Non è arrivata...|Ela não chegou...
B|Attendez, elle est là ! Elles sont identiques !|Aspetti, è lì! Sono identiche!|Espere, está ali! São idênticas!
A|Merci ! Je m'appelle Lia.|Grazie! Mi chiamo Lia.|Obrigada! Eu me chamo Lia.
B|Enchanté, Lia. Moi, c'est Théo.|Piacere, Lia. Io sono Teo.|Prazer, Lia. Eu sou o Teo.`, q:`
Por que eles discutem no começo?|Os dois acham que a mala é sua|Ela furou a fila|O voo atrasou
De quem era a mala, afinal?|Dele|Dela|De outro passageiro
Onde estava a outra mala?|Ali perto, e era igual|Em outro aeroporto|No hotel` },
{ t:'Um café minúsculo', s:'cafe', a:'lia', b:'theo', r:'Lia e Teo se encontram para um café.', l:`
B|Salut Lia ! Ça va ?|Ciao Lia! Come va?|Oi, Lia! Tudo bem?
A|Ça va bien ! Et toi ?|Bene! E tu?|Tudo bem! E você?
B|Un peu fatigué. Tu veux boire quelque chose ?|Un po' stanco. Vuoi bere qualcosa?|Um pouco cansado. Quer beber alguma coisa?
A|Oui, un café, s'il te plaît.|Sì, un caffè, per favore.|Quero, um café, por favor.
B+cafe|Voilà ton café.|Ecco il tuo caffè.|Aqui está o seu café.
A|Oh... il est très petit !|Oh... è piccolissimo!|Nossa... é pequenininho!
B|Bien sûr ! C'est un café français !|Certo! È un caffè italiano!|Claro! É um café <francês~italiano>!
A|Alors, encore un, s'il te plaît !|Allora, un altro, per favore!|Então, mais um, por favor!`, q:`
Como o Teo está?|Um pouco cansado|Com fome|Com pressa
O que surpreende a Lia?|O tamanho do café|O preço do café|A demora
O que ela faz no final?|Pede mais um|Vai embora|Troca por um chá` },
{ t:'Corre, o trem!', s:'estacao', a:'lia', b:'theo', r:'Faltam poucos minutos e a plataforma não é perto.', l:`
A+mala|Théo ! À quelle heure part le train ?|Teo! A che ora parte il treno?|Teo! A que horas sai o trem?
B|À trois heures.|Alle tre.|Às três.
A|Et quelle heure est-il ?|E che ore sono?|E que horas são?
B|Il est trois heures moins cinq !|Sono le tre meno cinque!|São cinco para as três!
A|Oh non ! C'est quel quai ?|Oh no! Che binario è?|Ai, não! Qual é a plataforma?
B+bilhete|Le quai numéro huit.|Il binario otto.|A plataforma oito.
A|C'est loin ?|È lontano?|É longe?
B|Oui ! On y va, vite !|Sì! Andiamo, presto!|É! Vamos, rápido!`, q:`
Quanto tempo falta para o trem sair?|Cinco minutos|Três horas|Oito minutos
Qual é a plataforma?|Oito|Três|Cinco
Por que eles saem correndo?|A plataforma é longe|Esqueceram o bilhete|Começou a chover` },
{ t:'Reserva fantasma', s:'hotel', a:'lia', b:'morel', r:'Lia chega ao hotel e o nome dela não está na lista.', l:`
A+mala|Bonsoir. J'ai une réservation au nom de Lia Souza.|Buonasera. Ho una prenotazione a nome Lia Souza.|Boa noite. Tenho uma reserva em nome de Lia Souza.
B|Un instant... Désolée, il n'y a pas de réservation.|Un attimo... Mi dispiace, non c'è nessuna prenotazione.|Um momento... Sinto muito, não há reserva.
A|Ce n'est pas possible ! C'est pour ce soir.|Non è possibile! È per stasera.|Não é possível! É para esta noite.
B|À l'Hôtel du Parc ?|All'Hotel del Parco?|No Hotel do Parque?
A|Non... à l'Hôtel du Port.|No... all'Hotel del Porto.|Não... no Hotel do Porto.
B|Ah ! Ici, c'est l'Hôtel du Parc.|Ah! Questo è l'Hotel del Parco.|Ah! Aqui é o Hotel do Parque.
A|Oh ! Et l'Hôtel du Port, c'est loin ?|Oh! E l'Hotel del Porto è lontano?|Ah! E o Hotel do Porto é longe?
B|Non, c'est la première rue à gauche.|No, è la prima strada a sinistra.|Não, é na primeira rua à esquerda.`, q:`
Qual é o problema de verdade?|Lia está no hotel errado|O hotel está lotado|Ela perdeu o passaporte
Para quando era a reserva?|Para esta noite|Para amanhã|Para a semana que vem
Onde fica o hotel certo?|Na primeira rua à esquerda|Do outro lado da cidade|Na primeira rua à direita` },
{ t:'Sorvete não se divide', s:'resto', a:'lia', b:'theo', r:'Jantar, fome e uma decisão importante sobre a sobremesa.', l:`
B|Tu as faim ?|Hai fame?|Está com fome?
A|Oui, j'ai très faim !|Sì, ho molta fame!|Estou com muita fome!
B|Le poisson est très bon ici.|Il pesce è molto buono qui.|O peixe é muito bom aqui.
A|Je n'aime pas le poisson.|Non mi piace il pesce.|Não gosto de peixe.
B|Alors, le poulet avec des frites ?|Allora, il pollo con le patatine fritte?|Então, frango com batata frita?
A|Parfait ! Et comme dessert ?|Perfetto! E come dolce?|Perfeito! E de sobremesa?
B|Une glace au chocolat pour deux ?|Un gelato al cioccolato per due?|Um sorvete de chocolate para dois?
A|Pour deux ? Non, deux glaces !|Per due? No, due gelati!|Para dois? Não, dois sorvetes!`, q:`
De que a Lia não gosta?|De peixe|De frango|De chocolate
O que ela vai comer?|Frango com batata frita|Peixe com salada|Só sobremesa
Qual é a graça do final?|Ela não quer dividir o sorvete|O sorvete acabou|Ele é alérgico a chocolate` },
{ t:'Piquenique', s:'mercado', a:'lia', b:'marc', r:'Lia faz compras na feira.', l:`
A|Bonjour ! Je voudrais du fromage, s'il vous plaît.|Buongiorno! Vorrei del formaggio, per favore.|Bom dia! Eu queria queijo, por favor.
B|Bien sûr. Vous voulez goûter ?|Certo. Vuole assaggiare?|Claro. Quer provar?
A|Oui... Mmm, c'est délicieux !|Sì... Mmm, è buonissimo!|Quero... Hum, é uma delícia!
B|Combien ? Un demi-kilo ?|Quanto? Mezzo chilo?|Quanto? Meio quilo?
A|Un peu moins. C'est pour un pique-nique.|Un po' di meno. È per un picnic.|Um pouco menos. É para um piquenique.
B|Voilà. Et avec ceci ?|Ecco. Altro?|Aqui está. Mais alguma coisa?
A+sacola|Du pain et deux pommes.|Del pane e due mele.|Pão e duas maçãs.
B|Ça fait douze euros. Bon pique-nique !|Sono dodici euro. Buon picnic!|São doze euros. Bom piquenique!`, q:`
Quanto queijo ela quer?|Menos de meio quilo|Meio quilo|Um quilo
Para que é a compra?|Para um piquenique|Para um jantar|Para levar ao Brasil
Quanto deu tudo?|Doze euros|Dois euros|Vinte euros` },
{ t:'O museu sumiu', s:'rua', a:'lia', b:'paul', r:'Lia procura o museu com o mapa na mão.', l:`
A+mapa|Excusez-moi, où est le musée ?|Mi scusi, dov'è il museo?|Com licença, onde fica o museu?
B|Le musée ? C'est très près !|Il museo? È vicinissimo!|O museu? É muito perto!
A|C'est à droite ou à gauche ?|È a destra o a sinistra?|É à direita ou à esquerda?
B|Ni à droite, ni à gauche.|Né a destra, né a sinistra.|Nem à direita, nem à esquerda.
A|Tout droit, alors ?|Sempre dritto, allora?|Em frente, então?
B|Non plus ! Regardez derrière vous.|Neanche! Guardi dietro di Lei.|Também não! Olhe atrás de você.
A|Oh ! C'est ici !|Oh! È qui!|Ah! É aqui!
B|Oui... mais c'est fermé le lundi.|Sì... ma il lunedì è chiuso.|É... mas fecha às segundas.`, q:`
Onde estava o museu?|Bem atrás dela|À direita|Longe dali
Que dia da semana deve ser?|Segunda-feira|Domingo|Sábado
O que dá errado no fim?|O museu está fechado|O mapa estava errado|O ingresso é caro` },
{ t:'Cinco sorvetes', s:'farmacia', a:'theo', b:'ines', r:'Teo passa mal e vai à farmácia.', l:`
A|Bonjour. Je ne me sens pas bien.|Buongiorno. Non mi sento bene.|Bom dia. Não estou me sentindo bem.
B|Qu'est-ce que vous avez ?|Che cosa ha?|O que o senhor tem?
A|J'ai mal au ventre.|Ho mal di pancia.|Estou com dor de barriga.
B|Vous avez de la fièvre ?|Ha la febbre?|Está com febre?
A|Non. Mais j'ai mangé cinq glaces.|No. Ma ho mangiato cinque gelati.|Não. Mas tomei cinco sorvetes.
B|Cinq glaces ? Aujourd'hui ?|Cinque gelati? Oggi?|Cinco sorvetes? Hoje?
A|Oui... C'était délicieux !|Sì... Erano buonissimi!|Foi... Estavam uma delícia!
B+remedio|Prenez ça, deux fois par jour. Et pas de glace !|Prenda questo, due volte al giorno. E niente gelato!|Tome isto, duas vezes por dia. E nada de sorvete!`, q:`
O que o Teo está sentindo?|Dor de barriga|Dor de cabeça|Febre
Qual foi a causa?|Cinco sorvetes no mesmo dia|Comida estragada|Um resfriado
O que a farmacêutica proíbe?|Sorvete|Café|Sair de casa` },
{ t:'Cadê o celular?', s:'rua', a:'lia', b:'theo', r:'Lia perdeu o telefone. Ou não.', l:`
A|Théo, j'ai perdu mon téléphone !|Teo, ho perso il telefono!|Teo, perdi meu celular!
B|Oh non ! Quand ?|Oh no! Quando?|Ah, não! Quando?
A|Je ne sais pas. Au café, peut-être.|Non lo so. Al bar, forse.|Não sei. No café, talvez.
B+celular|Attends, j'appelle ton numéro.|Aspetta, chiamo il tuo numero.|Espera, vou ligar para o seu número.
A|J'entends quelque chose...|Sento qualcosa...|Estou ouvindo alguma coisa...
B|C'est dans ton sac !|È nella tua borsa!|Está na sua bolsa!
A+celular|Oh... quelle honte !|Oh... che vergogna!|Ai... que vergonha!
B|Pas de problème. Maintenant, j'ai ton numéro !|Nessun problema. Adesso ho il tuo numero!|Sem problema. Agora eu tenho o seu número!`, q:`
Onde estava o celular?|Na bolsa da Lia|No café|Com o Teo
Como eles acharam?|Teo ligou para o número dela|Voltaram ao café|Um garçom devolveu
O que o Teo ganhou com isso?|O número da Lia|Um café|Uma carona` },
{ t:'A despedida', s:'estacao', a:'lia', b:'theo', r:'O trem da Lia sai ao meio-dia.', l:`
B|Alors, tu pars aujourd'hui ?|Allora, parti oggi?|Então, você vai embora hoje?
A+mala|Oui. Mon train part à midi.|Sì. Il mio treno parte a mezzogiorno.|Vou. Meu trem sai ao meio-dia.
B|Quel dommage...|Che peccato...|Que pena...
A|C'était génial de te rencontrer.|È stato bello conoscerti.|Foi muito bom te conhecer.
B|Tu vas où maintenant ?|Dove vai adesso?|Para onde você vai agora?
A|À la plage, pour une semaine.|Al mare, per una settimana.|Para a praia, por uma semana.
B+bilhete|Regarde : j'ai un billet aussi !|Guarda: ho un biglietto anch'io!|Olha: eu também tenho um bilhete!
A|Pour la plage ? Alors, on y va !|Per il mare? Allora, andiamo!|Para a praia? Então, vamos!`, q:`
A que horas sai o trem?|Ao meio-dia|Às seis|À meia-noite
Para onde a Lia vai?|Para a praia|Para o Brasil|Para outro museu
Qual é a surpresa?|Teo também comprou bilhete|O trem foi cancelado|Lia decidiu ficar` }
];
