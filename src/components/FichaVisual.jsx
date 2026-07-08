export default function FichaVisual({nome, classe, forca, agilidade, inteligencia}){
    const emoji = () => {
        if (classe == "Guerreiro") return "⚔️"
        if (classe == "Arqueiro") return "🏹"
        if (classe == "Mago") return "🔮"
        return "🛡️"
    }

    return (
        <div className="painel ficha-centro">
            <div className="icone-classe">{emoji()}</div>
            <h2 className="nome-heroi">{nome || "Desconhecido"}</h2>
            <p className="texto-classe">{classe}</p>

            <div className="area-status">
                {/* Barra força */}
                <div className="status-linha">
                    <div className="status-info"> 
                        <span>Força</span> 
                        <span>{forca}/20</span>
                    </div>
                    <div className="barra-fundo">
                        <div 
                            className="barra-preenchimento bg-forca"
                            style={{
                                width: `${(forca/20) * 100}%`
                            }}
                        >
                        </div>
                    </div>
                </div>

                {/* Barra Agilidade */}
                <div className="status-linha">
                    <div className="status-info"> 
                        <span>Agilidade</span> 
                        <span>{agilidade}/20</span>
                    </div>
                    <div className="barra-fundo">
                        <div 
                            className="barra-preenchimento bg-agilidade"
                            style={{
                                width: `${(agilidade/20) * 100}%`
                            }}
                        >
                        </div>
                    </div>
                </div>                

                {/* Barra Inteligencia */}
                <div className="status-linha">
                    <div className="status-info"> 
                        <span>Inteligência</span> 
                        <span>{inteligencia}/20</span>
                    </div>
                    <div className="barra-fundo">
                        <div 
                            className="barra-preenchimento bg-inteligencia"
                            style={{
                                width: `${(inteligencia/20) * 100}%`
                            }}
                        >
                        </div>
                    </div>
                </div>                  

            </div>


        </div>

       
    ) 

    

}