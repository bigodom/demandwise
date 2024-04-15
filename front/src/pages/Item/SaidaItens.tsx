import React, { useEffect, useState } from "react";
import { Withdrawal } from "../../types/Withdrawal";
import { Employee } from "../../types/Employee";
import api from "../../services/useApi";
import { useParams } from "react-router-dom";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Item } from "../../types/Item";

const SaidaItens = () => {
	const [saidas, setSaidas] = useState<Withdrawal[]>([]);
	const [funcionario, setFuncionario] = useState<Employee | null>(null);
	const { id } = useParams<{ id: string }>();
	const [itemName, setItemName] = useState('');
	const [filteredItems, setFilteredItems] = useState<Item[]>([]);
	const [selectedItemId, setSelectedItemId] = useState<number | null>(null);

	useEffect(() => {
		fetchSaidas();
		fetchFuncionario();
	}, []);

	const fetchSaidas = async () => {
		try {
			const res = await api.get(`/getitemsout/${id}`);
			setSaidas(res.data);
		} catch (error) {
			console.log(error);
		}
	}

	const fetchFuncionario = async () => {
		try {
			const resFunc = await api.get(`/employee/${id}`);
			setFuncionario(resFunc.data);
		} catch (error) {
			console.log(error);
		}
	}

	const handleCadastraSaida = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const formData = new FormData(event.currentTarget);

		if (!selectedItemId) {
			window.alert("o item não está cadastrado!");
			return;
		}

		const data = {
			employeeId: parseInt(id as string),
			itemId: selectedItemId,
			quantity: parseInt(formData.get('quantity') as string)
		}

		console.log(data);

		try {
			await api.post('/giveitem', data);
			window.alert("Saída cadastrada com sucesso!")
			fetchSaidas();
		} catch (error) {
			window.alert("Erro ao cadastrar saída!");
		}
	}

	const handleInputChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = event.target;
		setItemName(value);

		try {
			const response = await api.get(`/getitemsbyname/${value}`);
			setFilteredItems(response.data);
		} catch (error) {
			console.error('Erro ao buscar itens:', error);
		}
	}

	const handleItemSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
		const itemName = event.target.value;
		const selectedItem = filteredItems.find(item => item.name === itemName);
		setSelectedItemId(selectedItem?.id ?? null);
	};

	const handleReturnItem = async (id: number) => {
		const itemId = id;
		const confirmReturn = window.confirm('Deseja realmente devolver este item?' + itemId);

		if (!confirmReturn) {
			return;
		}

		try {
			await api.delete(`/returnitemandaddquantity/${id}`);
			fetchSaidas();
		} catch (error) {
			console.log(error);
		}
	}

	const handleDeleteItem = async (id: number) => {
		const itemid = id;
		const confirmDelete = window.confirm('Deseja realmente excluir este item?' + itemid);

		if (!confirmDelete) {
			return;
		}

		try {
			await api.delete(`/returnitem/${id}`);
			fetchSaidas();
		} catch (error) {
			console.log(error);
		}
	}

	const handleDownloadFicha = async () => {
		try {
				const response = await api.get(`/downloadnewemployee/${id}`, {
						responseType: 'blob'
				});

				const url = window.URL.createObjectURL(new Blob([response.data]));
				const link = document.createElement('a');
				link.href = url;
				link.setAttribute('download', 'funcionario.xlsx');
				document.body.appendChild(link);
				link.click();
		} catch (error) {
				console.error('Erro ao baixar a planilha:', error);
		}
	};

	return (
		<div className="container">
			<h1 className="m-3 text-center">Funcionario: {funcionario?.name}</h1>
			<div className="text-center mb-4">
			<button className="btn btn-primary" onClick={handleDownloadFicha}>Baixar Ficha</button>
			</div>
			<div className="border border rounded d-flex flex-column p-3 align-items-center gap-3">
				<h3>Cadastro de saída</h3>
				<form onSubmit={handleCadastraSaida} className="d-flex gap-5">
					<div className="form-floating">
						<input
							type="text"
							className="form-control"
							list="filterName"
							id="floatingInput"
							placeholder="name@example.com"
							value={itemName}
							onChange={handleInputChange}
							onSelect={handleItemSelect} />
						<label htmlFor="floatingInput">Digite o nome do item</label>
					</div>
					<datalist id="filterName" onChange={handleItemSelect as unknown as React.ChangeEventHandler<HTMLDataListElement>}>
						{filteredItems.map((item: Item) => (
							<option key={item.id} value={item.name} />
						))}
					</datalist>
					<div className="form-floating">
						<input type="number"
							className="form-control"
							id="floatingQuantity"
							placeholder="Quantidade"
							name="quantity" />
						<label htmlFor="floatingQuantity">Digite a quantidade</label>
					</div>
					<button type="submit" className="btn btn-primary align-self-center">Cadastrar Saída</button>
				</form>
			</div>
			<h1 className="text-center m-3">Histórico de saída</h1>
			<div style={{ height: '600px' }}>
				<div className="h-100 overflow-y-auto">
					<table className="table table-striped table-bordered table-hover " style={{ width: '100%', borderCollapse: 'collapse', margin: '0' }}>
						<thead>
							<tr>
								<th scope="col">Nome</th>
								<th scope="col">Quantidade</th>
								<th scope="col">Data</th>
								<th scope="col">Entrega</th>
								<th scope="col">Entrega</th>
							</tr>
						</thead>
						<tbody>
							{saidas.map((saida) => (
								<tr key={saida.id} className="align-middle">
									<td>{saida.item.name}</td>
									<td>{saida.quantity}</td>
									<td>{format(new Date(saida.withdrawalDate), "dd/MM/yyyy HH:mm", { locale: ptBR })}</td>
									<td><button className="btn btn-primary" onClick={() => handleReturnItem(saida.id)}>Devolver</button></td>
									<td><button className="btn btn-danger" onClick={() => handleDeleteItem(saida.id)}>Excluir</button></td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}

export default SaidaItens;
