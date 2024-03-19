import { useEffect, useState } from "react";
import { Employee } from "../../types/Employee";
import api from "../../services/useApi";
import { format } from 'date-fns';
import { useNavigate, useParams } from "react-router-dom";

const Funcionario: React.FC = () => {
    const { tipo } = useParams<{ tipo: string }>();
    const [funcionarios, setFuncionarios] = useState<Employee[]>([]);
    const [filtro, setFiltro] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchFuncionarios();
    }, [tipo]);

    const fetchFuncionarios = async () => {
        try {
            let res;
            if (tipo) {
                res = await api.get(`/getemployees/${tipo}`);
            } else {
                res = await api.get('/getemployees');
            }
            console.log(res.data);
            setFuncionarios(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleFilterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setFiltro(event.target.value)
    }

    const handleDeleteEmployee = async (id: number) => {
        try {
            await api.delete(`/employee/${id}`);
            fetchFuncionarios();
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <h1>Funcionários</h1>
                </div>
                <div className="col-12">
                    <div className="row">
                        <div className="col-6">
                            <div className="input-group mb-3">
                                <input type="text" className="form-control" placeholder="Filtrar por nome" aria-label="Filtrar por nome" aria-describedby="basic-addon1" value={filtro} onChange={handleFilterChange} />
                            </div>
                        </div>
                        <div className="col-6">
                            <div className="d-flex justify-content-end">
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th scope="col">Nome</th>
                                <th scope="col">Empresa</th>
                                <th scope="col">Departamento</th>
                                <th scope="col">Cargo</th>
                                <th scope="col">Data de Admissão</th>
                                <th scope="col">Camisa</th>
                                <th scope="col">Calça</th>
                                <th scope="col">Calçado</th>
                                <th scope="col">...</th>
                                <th scope="col">...</th>
                            </tr>
                        </thead>
                        <tbody>
                            {funcionarios.filter((funcionario: Employee) => funcionario.name.toLowerCase().includes(filtro.toLowerCase())).map((funcionario: Employee) => (
                                <tr key={funcionario.id} className="align-middle">
                                    <td>{funcionario.name}</td>
                                    <td>{funcionario.company}</td>
                                    <td>{funcionario.department}</td>
                                    <td>{funcionario.role}</td>
                                    <td>{format(funcionario.admissionDate, 'dd-MM-yyyy')}</td>
                                    <td>{funcionario.shirt_size}</td>
                                    <td>{funcionario.pants_size}</td>
                                    <td>{funcionario.shoes_size}</td>
                                    <td><button className="btn btn-danger" onClick={() => handleDeleteEmployee(funcionario.id ?? 0)}>Excluir</button></td>
                                    <td><button className="btn btn-primary" onClick={() => navigate(`/atualizarfuncionario/${funcionario.id}`)}>Atualizar</button></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Funcionario;