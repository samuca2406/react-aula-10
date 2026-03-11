import Linux from '../assets/imagem/Linux.jpg'
import Tsxx from '../assets/imagem/tsxx.jpg'
import VisualG from '../assets/imagem/VisualG.png'
import php from '../assets/imagem/php.png'
import Python from '../assets/imagem/python.jpg'
import Java from '../assets/imagem/java.jpg'
export default function Cursos() {
  return (
    <>
      <div className="imagens">
        <img src={Linux} alt="Senac" />
        <p>nos temos curso de linux</p>
        <button>me inscrever</button>
        <br />
        <br />  
     <img src={Tsxx} alt="teste" />
     <p>nos temos curso de Typer Script</p> 
     <br />
     <button>me inscrever</button>
     <br />
     <img src={VisualG} alt="teste" /> 
     <p>nos temos curso de VisualG(para iniciantes)</p>
     <br />
     <button>me inscrever</button>
     <br />
     <img src={php} alt="teste" /> 
     <p>nos temos curso de VisualG(para iniciantes)</p>
     <br />
     <button>me inscrever</button>
     <br />
     <img src={Python} alt="teste" /> 
     <p>nos temos curso de VisualG(para iniciantes)</p>
     <br />
     <button>me inscrever</button>
     <br />
     <img src={Java} alt="teste" /> 
     <p>nos temos curso de VisualG(para iniciantes)</p>
     <br />
     <button>me inscrever</button>
      </div>
    </>
  )
}