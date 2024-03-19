import { Employee } from "../../types/Employee";
import api from "../../services/useApi";

const CadastraFuncionario: React.FC = () => {

    const handleCadastraFuncionario = async (event: React.FormEvent<HTMLFormElement> ) => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const admissionDate = formData.get('admissionDate') as string;
        let adjustedAdmissionDate = admissionDate ? new Date(admissionDate) : new Date(); // Se não houver data, use a data atual
        adjustedAdmissionDate.setHours(adjustedAdmissionDate.getHours() + 4); // Adiciona uma hora à data
        
        const adjustedAdmissionDateISO = adjustedAdmissionDate.toISOString(); // Formata a data para ISO8601     

        const data: Employee = {
            name: formData.get('name') as string,
            company: formData.get('company') as string,
            role: formData.get('role') as string,
            department: formData.get('department') as string,
            admissionDate: adjustedAdmissionDateISO,
            shirt_size: formData.get('shirt_size') as string,
            pants_size: parseInt(formData.get('pants_size') as string),
            shoes_size: parseInt(formData.get('shoes_size') as string),
        }

        console.log(data);

        try {
            await api.post('/employee', data);
            console.log('Funcionário cadastrado com sucesso!')
        } catch (error) {
            console.log(error);
        }

    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <h1>Cadastrar Funcionário</h1>
                </div>
                <div className="col-12">
                    <form onSubmit={handleCadastraFuncionario}>
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label">Nome</label>
                            <input type="text" className="form-control" id="name" name="name" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="company" className="form-label">Empresa</label>
                            <input type="text" className="form-control" id="company" name="company" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="role" className="form-label">Cargo</label>
                            <input type="text" className="form-control" id="role" name="role" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="department" className="form-label">Departamento</label>
                            <input type="text" className="form-control" id="department" name="department" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="admissionDate" className="form-label">Data de Admissão</label>
                            <input type="date" className="form-control" id="admissionDate" name="admissionDate" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="shirt_size" className="form-label">Tamanho da Camisa</label>
                            <input type="text" className="form-control" id="shirt_size" name="shirt_size" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="pants_size" className="form-label">Tamanho da Calça</label>
                            <input type="number" className="form-control" id="pants_size" name="pants_size" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="shoes_size" className="form-label">Tamanho do Sapato</label>
                            <input type="number" className="form-control" id="shoes_size" name="shoes_size" />
                        </div>
                        <button type="submit" className="btn btn-primary">Cadastrar</button>
                    </form>
                </div>
            </div>
        </div>
    )

}

export default CadastraFuncionario;