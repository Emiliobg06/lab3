import { useRef , useState } from "react";
export const Focus = () => {

    const matriculaR = useRef();
    const nombreR = useRef();
    const apellidoR = useRef();
    const edadR = useRef();
    const universidadR = useRef();
    const carreraR = useRef();

    const [data, setData] = useState(null);

    const onClick = () => {
        setData({
            matricula: matriculaR.current.value,
            nombre: nombreR.current.value,
            apellido: apellidoR.current.value,
            edad: edadR.current.value,
            universidad: universidadR.current.value,
            carrera: carreraR.current.value
        });
    }
    return (
        <>
            <h1>Pantalla Focus</h1>
            <hr/>

            <input ref={matriculaR} type="text" placeholder="Matrícula" className="form-control"/>
            <input ref={nombreR} type="text" placeholder="Nombre" className="form-control"/>
            <input ref={apellidoR} type="text" placeholder="Apellido" className="form-control"/>
            <input ref={edadR} type="text" placeholder="Edad" className="form-control"/>
            <input ref={universidadR} type="text" placeholder="Universidad" className="form-control"/>
            <input ref={carreraR} type="text" placeholder="Carrera" className="form-control"/>

            <button className="btn btn-primary mt2" onClick={onClick}>
                Enviar
            </button>

            {data && (
                <div className="mt-3">
                    <p>Matrícula: {data.matricula}</p>
                    <p>Nombre: {data.nombre}</p>
                    <p>Apellido: {data.apellido}</p>
                    <p>Edad: {data.edad}</p>
                    <p>Universidad: {data.universidad}</p>
                    <p>Carrera: {data.carrera}</p>
                </div>
            )}
        </>
    )
}