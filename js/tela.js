const tela = {
    largura: 1200,
    altura: 600,
    cor: "#0000ff",
    
    desenhar(){
        ctx.fillStyle = this.cor;
        ctx.fillRect(0,30, canvas.width, canvas.height);
    }
}

