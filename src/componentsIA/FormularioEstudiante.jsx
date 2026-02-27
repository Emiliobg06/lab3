import React, { useState, useEffect } from 'react';
import { useFocus } from '../hooksIA/useFocus';

export const FormularioEstudiante = () => {
    const [formData, setFormData] = useState({
        matricula: '',
        nombre: '',
        apellidos: '',
        edad: '',
        universidad: '',
        carrera: ''
    });

    const [enviado, setEnviado] = useState(false);
    const { ref: refMatricula, setFocus: focusMatricula } = useFocus();

    // useEffect para enfocar el campo de matrícula al montarse el componente
    useEffect(() => {
        focusMatricula();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setEnviado(true);
    };

    return (
        <div style={{ maxWidth: '500px', margin: '20px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
            <h1>Formulario de Estudiante</h1>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label htmlFor="matricula">Matrícula: </label>
                    <input
                        ref={refMatricula}
                        type="text"
                        id="matricula"
                        name="matricula"
                        value={formData.matricula}
                        onChange={handleChange}
                        placeholder="Ingrese matrícula"
                        style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label htmlFor="nombre">Nombre: </label>
                    <input
                        type="text"
                        id="nombre"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        placeholder="Ingrese nombre"
                        style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label htmlFor="apellidos">Apellidos: </label>
                    <input
                        type="text"
                        id="apellidos"
                        name="apellidos"
                        value={formData.apellidos}
                        onChange={handleChange}
                        placeholder="Ingrese apellidos"
                        style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label htmlFor="edad">Edad: </label>
                    <input
                        type="text"
                        id="edad"
                        name="edad"
                        value={formData.edad}
                        onChange={handleChange}
                        placeholder="Ingrese edad"
                        style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label htmlFor="universidad">Universidad: </label>
                    <input
                        type="text"
                        id="universidad"
                        name="universidad"
                        value={formData.universidad}
                        onChange={handleChange}
                        placeholder="Ingrese universidad"
                        style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label htmlFor="carrera">Carrera: </label>
                    <input
                        type="text"
                        id="carrera"
                        name="carrera"
                        value={formData.carrera}
                        onChange={handleChange}
                        placeholder="Ingrese carrera"
                        style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                    />
                </div>

                <button
                    type="submit"
                    style={{
                        width: '100%',
                        padding: '10px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '16px'
                    }}
                >
                    Enviar
                </button>
            </form>

            {enviado && (
                <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
                    <h2>Datos Registrados:</h2>
                    <p><strong>Matrícula:</strong> {formData.matricula}</p>
                    <p><strong>Nombre:</strong> {formData.nombre}</p>
                    <p><strong>Apellidos:</strong> {formData.apellidos}</p>
                    <p><strong>Edad:</strong> {formData.edad}</p>
                    <p><strong>Universidad:</strong> {formData.universidad}</p>
                    <p><strong>Carrera:</strong> {formData.carrera}</p>
                </div>
            )}
        </div>
    );
};
