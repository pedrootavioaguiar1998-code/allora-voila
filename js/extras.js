/* Bolso: placas e cardápio. Mesmo formato das frases. */
const PLACAS = `
Saída|Sortie|sór-ti|Uscita|u-CHI-ta
Entrada|Entrée|ã-trê|Ingresso|in-GRÉS-so
Empurre|Poussez|pu-ssê|Spingere|SPIN-dje-re
Puxe|Tirez|ti-rê|Tirare|ti-RA-re
Aberto|Ouvert|u-vér|Aperto|a-PÉR-to
Fechado|Fermé|fér-mê|Chiuso|KIU-zo
Banheiros|Toilettes|tua-lét|Servizi|ser-VI-tsi
Homens|Hommes|óm|Uomini|UÓ-mi-ni
Mulheres|Femmes|fam|Donne|DÓN-ne
Proibido fumar|Interdiction de fumer|ẽ-tér-dik-ssiõ dö fü-mê|Vietato fumare|vie-TA-to fu-MA-re
Fora de serviço|Hors service|ór sér-viss|Fuori servizio|FUÓ-ri ser-VI-tsio
Partidas|Départs|dê-par|Partenze|par-TÉN-tse
Chegadas|Arrivées|a-ri-vê|Arrivi|ar-RI-vi
Atrasado|Retardé|rö-tar-dê|In ritardo|in ri-TAR-do
Cancelado|Supprimé|sü-pri-mê|Cancellato|can-tchel-LA-to
Bilheteria|Billetterie|bi-ié-tri|Biglietteria|bi-lhet-te-RI-a
Caixa|Caisse|kés|Cassa|CAS-sa
Grátis|Gratuit|gra-tüí|Gratuito|gra-TU-i-to
Liquidação|Soldes|sóld|Saldi|SAL-di
Água potável|Eau potable|ô pó-tabl|Acqua potabile|A-kua po-TA-bi-le`;
const CARDAPIO = `
Carne de boi|Bœuf|böf|Manzo|MAN-dzo
Porco|Porc|pór|Maiale|ma-IA-le
Frango|Poulet|pu-lé|Pollo|POL-lo
Cordeiro|Agneau|a-nhô|Agnello|a-NHÉL-lo
Pato|Canard|ka-nar|Anatra|A-na-tra
Camarão|Crevettes|krö-vét|Gamberi|GAM-be-ri
Mexilhões|Moules|mul|Cozze|CÓT-tse
Atum|Thon|tõ|Tonno|TON-no
Ovo|Œuf|öf|Uovo|UÓ-vo
Cogumelos|Champignons|chã-pi-nhõ|Funghi|FUN-gui
Batata|Pomme de terre|póm dö tér|Patata|pa-TA-ta
Arroz|Riz|ri|Riso|RI-zo
Feijão|Haricots|a-ri-kô|Fagioli|fa-DJO-li
Alho|Ail|ai|Aglio|A-lho
Manteiga|Beurre|bör|Burro|BUR-ro
Creme de leite|Crème|krém|Panna|PAN-na
Morango|Fraise|fréz|Fragola|FRA-go-la
Pêssego|Pêche|péch|Pesca|PÉS-ca
Limão|Citron|si-trõ|Limone|li-MO-ne
Cerveja|Bière|biér|Birra|BIR-ra`;

/* Conversa livre: quem o Claude interpreta */
const PAPEIS = [
  { id:'garcom', a:'luc', s:'cafe', t:'Garçom do café', d:'Peça, pergunte o preço, mude de ideia.' },
  { id:'hotel', a:'morel', s:'hotel', t:'Recepcionista do hotel', d:'Faça o check-in ou reclame do chuveiro.' },
  { id:'rua', a:'paul', s:'rua', t:'Morador na rua', d:'Descubra como chegar a algum lugar.' },
  { id:'trem', a:'hugo', s:'estacao', t:'Bilheteiro da estação', d:'Compre a passagem e ache a plataforma.' },
  { id:'loja', a:'camille', s:'loja', t:'Vendedora da loja', d:'Experimente, pechinche, compre.' },
  { id:'feira', a:'marc', s:'mercado', t:'Feirante', d:'Compre queijo, fruta e pão.' },
  { id:'farmacia', a:'ines', s:'farmacia', t:'Farmacêutica', d:'Explique o que está doendo.' },
  { id:'amigo', a:'theo', s:'bar', t:'Alguém que você conheceu no bar', d:'Fale de você, da viagem, da vida.' }
];

/* Nomes dos cenários */
const LUGARES = { rua:'Na rua', cafe:'No café', resto:'No restaurante', hotel:'No hotel', estacao:'Na estação', aero:'No aeroporto',
  mercado:'Na feira', loja:'Na loja', farmacia:'Na farmácia', museu:'No museu', trem:'No trem', bar:'No bar', fone:'Ao telefone' };

/* Semanas da trilha: cidade de cada idioma */
const SEMANAS = [
  { de:1, ate:7, t:'Sobreviver', d:'Cumprimentar, pedir, perguntar e contar', fr:'Paris', it:'Roma' },
  { de:8, ate:14, t:'Comer e dormir', d:'Café, restaurante e hotel sem susto', fr:'Lyon', it:'Napoli' },
  { de:15, ate:21, t:'Circular e comprar', d:'Rua, metrô, trem, lojas e feira', fr:'Nice', it:'Venezia' },
  { de:22, ate:30, t:'Imprevistos e papo', d:'Farmácia, polícia, amigos e histórias', fr:'Mont Saint-Michel', it:'Firenze' }
];
