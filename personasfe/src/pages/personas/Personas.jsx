import s from './Personas.module.css';
import editImage from '@/assets/edit.png';
import deleteImage from '@/assets/delete.png';
import M from '@/assets/M.png';
import F from '@/assets/F.png';
import {useEffect, useState} from 'react';

function Personas() {
    const [personas, setPersonas] = useState([]);
    const [persona, setPersona] = useState({cedula:'',nombre:'',sexo:''});
    useEffect(() => {
        if(personas.length === 0)
            handleList();
    }, []);
    const backend="http://localhost:8080/api";
    function handleFieldChange(event) {
        const field = event.target;
        const value = field.value;
        const name = field.name;
        let personaChanged = {...persona};
        personaChanged[name] = value;
        setPersona(personaChanged);
    }
    function handleList(){
        const request = new Request(backend+'/personas', {method: 'GET', headers: { }});
        (async ()=>{
            const response = await fetch(request);
            if (!response.ok) {alert("Error: "+response.status);return;}
            const personas = await response.json();
            setPersonas(personas);
        })();
    }
    function handleFindBySexo(sexo) {
        const request = new Request(backend + '/personas/findBySexo/' + sexo, {method: 'GET'});
        (async () => {
            const response = await fetch(request);
            if (!response.ok) {alert("Error: " + response.status); return;}
            const personas = await response.json();
            setPersonas(personas);
        })();
    }
    function handleEdit(entity){
        setPersona(entity);
    }
    function handleClear(){
        setPersona({cedula:'',nombre:'',sexo:''});
    }
    function handleSave(event){
        event.preventDefault();
        const request = new Request(backend+'/personas',{method: 'POST',headers: { 'Content-Type': 'application/json'},body: JSON.stringify(persona)});
        (async ()=>{
            const response = await fetch(request);
            if (!response.ok) {alert("Error: "+response.status);return;}
            handleClear();
            handleList();
        })();
    }
    function handleUpdate(event){
        event.preventDefault();
        const request = new Request(backend+'/personas/'+persona.cedula,{method: 'PUT',headers: { 'Content-Type': 'application/json'},body: JSON.stringify(persona)});
        (async ()=>{
            const response = await fetch(request);
            if (!response.ok) {alert("Error: "+response.status);return;}
            handleClear();
            handleList();
        })();
    }
    function handleDelete(entity){
        const request = new Request(backend+'/personas/'+entity.cedula,{method: 'DELETE',headers: { 'Content-Type': 'application/json'}});
        (async ()=>{
            const response = await fetch(request);
            if (!response.ok) {alert("Error: "+response.status);return;}
            handleClear();
            handleList();
        })();
    }

    return (
        <>
            <Edit entity={persona} handleFieldChange={handleFieldChange} handleSave={handleSave} handleClear={handleClear} handleUpdate={handleUpdate}/>
            <hr/>
            <div style={{display:'flex', gap:'8px', margin:'8px 0', justifyContent:'center'}}>
                <button
                    onClick={() => handleFindBySexo('M')}
                    style={{background:'rgba(42,123,155,1)', color:'white', border:'none', borderRadius:'8px', padding:'6px 14px', cursor:'pointer'}}>
                    Hombres
                </button>
                <button
                    onClick={() => handleFindBySexo('F')}
                    style={{background:'rgba(87,199,133,1)', color:'white', border:'none', borderRadius:'8px', padding:'6px 14px', cursor:'pointer'}}>
                    Mujeres
                </button>
                <button
                    onClick={handleList}
                    style={{background:'rgba(237,221,83,1)', color:'white', border:'none', borderRadius:'8px', padding:'6px 14px', cursor:'pointer'}}>
                    Todos
                </button>
            </div>
            <List list={personas} handleEdit={handleEdit} handleDelete={handleDelete}/>
        </>
    );
}

function Edit({entity,handleFieldChange,handleSave,handleClear,handleUpdate}){
    return (
        <div id="formularioDiv">
            <form name="formulario" id="formulario" onSubmit={handleSave}>
                <table border="0" cellPadding="3" cellSpacing="4">
                    <tbody>
                    <tr>
                        <td className={s.etiqueta}>Cedula</td>
                        <td><input type="text" name="cedula" id="cedula" value={entity.cedula} required onChange={handleFieldChange}/></td>
                    </tr>
                    <tr>
                        <td className={s.etiqueta}>Nombre</td>
                        <td><input type="text" name="nombre" id="nombre" value={entity.nombre} required onChange={handleFieldChange}/></td>
                    </tr>
                    <tr>
                        <td className={s.etiqueta}>Sexo</td>
                        <td>
                            <table>
                                <tbody>
                                <tr>
                                    <td><input type="radio" name="sexo" value="M" id="sexoMasc" checked={entity.sexo === 'M'} required onChange={handleFieldChange}/></td>
                                    <td className={s.tdMasc}></td>
                                    <td><input type="radio" name="sexo" value="F" id="sexoFem" checked={entity.sexo === 'F'} required onChange={handleFieldChange}/></td>
                                    <td className={s.tdFem}></td>
                                </tr>
                                </tbody>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td className={s.titulo} colSpan="2">
                            <input id="registrar" className={s.boton} type="submit" value="Registrar" /> &nbsp;
                            <input id="editar" className={s.boton} type="button" value="Editar" onClick={handleUpdate} /> &nbsp;
                            <input id="limpiar" className={s.boton} type="button" value="Limpiar" onClick={handleClear}/>
                        </td>
                    </tr>
                    </tbody>
                </table>
            </form>
        </div>
    )
}

function List({list, handleEdit, handleDelete}){
    return (
        <div id="listadoDiv">
            <table className={s.grid}>
                <thead>
                <tr><th>Cedula</th>
                    <th>Nombre</th>
                    <th>Sexo</th><th>...</th><th>...</th></tr>
                </thead>
                <tbody id="listado">
                {list.map(persona => <Item persona={persona} key={persona.cedula} handleEdit={handleEdit} handleDelete={handleDelete}/>)}
                </tbody>
            </table>
        </div>
    );
}

function Item({persona, handleEdit, handleDelete}){
    return (
        <tr>
            <td>{persona.cedula}</td>
            <td>{persona.nombre}</td>
            <td><img className={s.icon} src={persona.sexo === 'M' ? M : F}/></td>
            <td><img src={editImage} onClick={() => handleEdit(persona)}/></td>
            <td><img src={deleteImage} onClick={() => handleDelete(persona)}/></td>
        </tr>
    );
}

export default Personas;