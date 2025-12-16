class TrilhaSonora {

    arqImagem=[ // Array aqui
        "mp3\\trilha.mp3",
        "mp3\\trilha2.mp3",
        "mp3\\trilha3.mp3",
        "mp3\\trilha4.mp3",
        "mp3\\trilha5.mp3",
    ];

    constructor(){
        this.jogandoJogo = new Audio();
        this.jogandoJogo.src= this.arqImagem[Math.floor(Math.random() * this.arqImagem.length)]; // chamada para música randon aqui
        this.cobraComeu = new Audio();
        this.cobraComeu.src= "mp3\\comida.wav";
        this.fimJogo = new Audio();
        this.fimJogo.src= "mp3\\gameover.mp3";
    }
    tocar(trilha){
        if (trilha == "jogandoJogo") this.jogandoJogo.play();
        if (trilha == "cobraComeu")  this.cobraComeu.play();
        if (trilha == "fimJogo")  this.fimJogo.play();
    }
}