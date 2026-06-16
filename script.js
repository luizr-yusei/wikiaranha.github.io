const aranhas=[

{

nome:"Tobey Maguire",

descricao:"Primeiro Homem-Aranha do cinema moderno. Enfrentou Duende Verde, Doutor Octopus e Venom.",

imagem:"tobey.jpg"

},

{

nome:"Andrew Garfield",

descricao:"Versão mais ágil e engraçada do herói, enfrentou Lagarto e Electro.",

imagem:"andrew.jpg"

},

{

nome:"Tom Holland",

descricao:"O Homem-Aranha do MCU treinado por Tony Stark.",

imagem:"tom.jpg"

},

{

nome:"Miles Morales",

descricao:"Novo Homem-Aranha do universo Ultimate e protagonista do Aranhaverso.",

imagem:"miles.jpg"

},

{

nome:"Spider-Gwen",

descricao:"Gwen Stacy tornou-se a heroína de seu universo.",

imagem:"gwen.jpg"

},

{

nome:"Spider-Man 2099",

descricao:"Miguel O'Hara é o Homem-Aranha do futuro.",

imagem:"spider2099.jpg"

},

{

nome:"Spider-Man Noir",

descricao:"Versão noir dos anos 30.",

imagem:"noir.jpg"

},

{

nome:"Spider-Punk",

descricao:"Hobie Brown luta contra o sistema usando sua guitarra.",

imagem:"punk.jpg"

},

{

nome:"Peni Parker",

descricao:"Pilota um robô inspirado em anime.",

imagem:"peni.jpg"

},

{

nome:"Spider-Ham",

descricao:"Um porco que também é Homem-Aranha.",

imagem:"ham.jpg"

},

{

nome:"Scarlet Spider",

descricao:"Clone de Peter Parker chamado Ben Reilly.",

imagem:"scarlet.jpg"

},

{

nome:"Superior Spider-Man",

descricao:"Doutor Octopus assumiu o corpo de Peter Parker.",

imagem:"superior.jpg"

},

{

nome:"Spider-UK",

descricao:"Billy Braddock é o Homem-Aranha do Reino Unido e membro da Aranha-Força.",

imagem:"spideruk.jpg"

},

{

nome:"Spider-Man India",

descricao:"Pavitr Prabhakar é a versão indiana do Homem-Aranha.",

imagem:"india.jpg"

},

{

nome:"Spider-Woman",

descricao:"Jessica Drew possui poderes semelhantes aos do Homem-Aranha e atua como heroína independente.",

imagem:"jessica.jpg"

},

{

nome:"Silk",

descricao:"Cindy Moon foi picada pela mesma aranha radioativa que Peter Parker.",

imagem:"silk.jpg"

},

{

nome:"Kaine Parker",

descricao:"Clone imperfeito de Peter Parker que assume o manto do Scarlet Spider.",

imagem:"kaine.jpg"

},

{

nome:"Spider-Man Unlimited",

descricao:"Versão que usa um uniforme nanotecnológico azul e vermelho.",

imagem:"unlimited.jpg"

},

{

nome:"Cosmic Spider-Man",

descricao:"Peter Parker recebeu os poderes da Força Enigma, tornando-se extremamente poderoso.",

imagem:"cosmic.jpg"

},

{

nome:"Spider-Man 1602",

descricao:"Versão do Homem-Aranha que vive no ano de 1602.",

imagem:"1602.jpg"

},

{

nome:"Spider-Man Assassin",

descricao:"Versão alternativa onde Peter Parker se torna um assassino treinado.",

imagem:"assassin.jpg"

},

{

nome:"Spider-Man Zombie",

descricao:"Peter Parker infectado por um vírus zumbi.",

imagem:"zombie.jpg"

},

{

nome:"Spider-Carnage",

descricao:"Ben Reilly fundido ao simbionte Carnificina, tornando-se extremamente perigoso.",

imagem:"spidercarnage.jpg"

},

{

nome:"Spider-Ma'am",

descricao:"Tia May recebeu os poderes de aranha em um universo alternativo.",

imagem:"spidermaam.jpg"

},

{

nome:"Spider-Girl",

descricao:"Mayday Parker, filha de Peter Parker e Mary Jane.",

imagem:"mayday.jpg"

},

{

nome:"Spider-Man 2211",

descricao:"Max Borne é o Homem-Aranha do século XXIII.",

imagem:"2211.jpg"

},

{

nome:"Spider-Knight",

descricao:"Versão medieval do Homem-Aranha que combate usando espada e armadura.",

imagem:"knight.jpg"

},

{

nome:"Spider-Monkey",

descricao:"Macaco que ganhou poderes de aranha em um universo alternativo.",

imagem:"monkey.jpg"

},

{

nome:"Spider-Cat",

descricao:"Um gato que possui habilidades semelhantes às do Homem-Aranha.",

imagem:"cat.jpg"

},

{

nome:"Spider-Rex",

descricao:"Um Tiranossauro Rex com poderes de Homem-Aranha.",

imagem:"rex.jpg"

},

{

nome:"Sun-Spider",

descricao:"Charlotte Webber usa muletas e poderes aracnídeos para combater o crime.",

imagem:"sunspider.jpg"

},

{

nome:"Web-Slinger",

descricao:"Versão do Velho Oeste que combate criminosos como um pistoleiro mascarado.",

imagem:"webslinger.jpg"

},

{

nome:"Spider-Man PS4",

descricao:"Versão dos jogos da Insomniac Games, experiente e altamente habilidosa.",

imagem:"ps4.jpg"

},

{

nome:"Spider-Man Noir (Live Action)",

descricao:"Versão interpretada por Nicolas Cage na série do Homem-Aranha Noir.",

imagem:"noirlive.jpg"

},


{

nome:"Spiderling",

descricao:"Anna-May Parker, filha de Peter Parker em um universo alternativo.",

imagem:"spiderling.jpg"

},

{

nome:"Old Man Spider",

descricao:"Versão idosa de Peter Parker que sobreviveu a inúmeras batalhas.",

imagem:"oldman.jpg"

}

];

const cards=document.getElementById("cards");

aranhas.forEach(a=>{

cards.innerHTML+=`

<div class="card">

<img src="${a.imagem}">

<h2>${a.nome}</h2>

</div>

`;

});

const card=document.querySelectorAll(".card");

const janela=document.getElementById("janela");

const nome=document.getElementById("nome");

const descricao=document.getElementById("descricao");

const foto=document.getElementById("foto");

card.forEach((c,i)=>{

c.onclick=()=>{

janela.style.display="flex";

nome.innerHTML=aranhas[i].nome;

descricao.innerHTML=aranhas[i].descricao;

foto.src=aranhas[i].imagem;

}

});

document.getElementById("fechar").onclick=()=>{

janela.style.display="none";

}