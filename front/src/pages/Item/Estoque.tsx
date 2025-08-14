import { useEffect, useState } from "react";
import Papa from 'papaparse';
import { Item } from "../../types/Item";
import { useNavigate } from "react-router-dom";
import api from "../../services/useApi";

const Estoque: React.FC = () => {
    const [estoque, setEstoque] = useState<Item[]>([]);
    const [filtroName, setFiltroName] = useState('');
    const [filtroType, setFiltroType] = useState('');
    const [filtroSector, setFiltroSector] = useState('');
    const [sortOrder] = useState('asc');
    const navigate = useNavigate();

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const res = await api.get('/getitems');
            setEstoque(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleFilterNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setFiltroName(event.target.value)
    }
    const handleFilterTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setFiltroType(event.target.value)
    }
    const handleFilterSectorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setFiltroSector(event.target.value)
    }

    const sortedEstoque = [...estoque].sort((a: Item, b: Item) => {
        const nameA = (a.name && a.name.toLowerCase()) ?? '';
        const nameB = (b.name && b.name.toLowerCase()) ?? '';

        const validateSortOrder = sortOrder === 'asc' ? 'asc' : 'desc';

        if (validateSortOrder === 'asc') {
            return nameA.localeCompare(nameB);
        } else {
            return nameB.localeCompare(nameA);
        }
    });

    const handleDeleteItem = async (id: number) => {
        const confirmDelete = window.confirm('Deseja realmente excluir este item?');

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/item/${id}`);
            fetchItems();
        } catch (error) {
            console.log(error);
        }
    }

    const [items, setItems] = useState<Item[]>([]);
    const [itemName, setItemName] = useState('');
    const [itemQuantity, setItemQuantity] = useState(0);
    const [itemType, setItemType] = useState('');
    const [itemSector, setItemSector] = useState('');
    const [itemEan, setItemEan] = useState('');
    const [itemSize, setItemSize] = useState('');


    const handleCreateItem = async () => {
        try {
            const verifyItem = items.find((item: Item) => item.name === itemName);
            if (verifyItem) {
                window.alert('Item já cadastrado!');
                return;
            }
            const data = {
                name: itemName,
                quantity: itemQuantity,
                type: itemType,
                sector: itemSector,
                ean: itemEan,
                size: itemSize
            }
            await api.post('/item', data);
            fetchItems();
        } catch (error) {
            console.log(error);
        }
    }

    const handleExportCSV = () => {
        // Extract only the needed columns
        const csvData = estoque.map(({ name, quantity, type, sector, size, ean }) => ({
            NOME: name,
            QUANTIDADE: quantity,
            TIPO: type,
            SETOR: sector,
            TAMANHO: size,
            EAN: ean
        }));

        // Create CSV string manually
        const csv = Papa.unparse(csvData, {
            columns: ['NOME', 'QUANTIDADE', 'TIPO', 'SETOR', 'TAMANHO', 'EAN'],
            delimiter: ';',
        });

        const csvBlob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });

        // Create a link and trigger a click to download the file
        const csvURL = window.URL.createObjectURL(csvBlob);
        const tempLink = document.createElement('a');
        tempLink.href = csvURL;
        tempLink.setAttribute('download', 'estoque.csv');
        document.body.appendChild(tempLink);
        tempLink.click();
        document.body.removeChild(tempLink);
    }

    return (
        <div className="container">
            <div className="row g-3 mt-3 border rounded p-4">
                <h1 className="text-center m-0">Cadastrar Item</h1>
                <div className="col-sm-6">
                    <label htmlFor="name" className="form-label">Nome</label>
                    <input type="text" className="form-control" id="name" value={itemName} onChange={(e) => setItemName(e.target.value)} />
                </div>
                <div className="col-sm-3">
                    <label htmlFor="type" className="form-label">Tipo</label>
                    <input type="text" className="form-control" id="type" value={itemType} onChange={(e) => setItemType(e.target.value)} />
                </div>
                <div className="col-sm-3">
                    <label htmlFor="sector" className="form-label">Setor</label>
                    <input type="text" className="form-control" id="sector" value={itemSector} onChange={(e) => setItemSector(e.target.value)} />
                </div>
                <div className="col-sm-2">
                    <label htmlFor="quantity" className="form-label">Quantidade</label>
                    <input type="number" className="form-control" id="quantity" value={itemQuantity} onChange={(e) => setItemQuantity(parseInt(e.target.value))} />
                </div>
                <div className="col-sm-2">
                    <label htmlFor="size" className="form-label">Tamanho (Se tiver)</label>
                    <input type="text" className="form-control" id="size" value={itemSize} onChange={(e) => setItemSize(e.target.value)} />
                </div>
                <div className="col">
                    <label htmlFor="ean" className="form-label">Código de barras (se tiver)</label>
                    <input type="text" className="form-control" id="ean" value={itemEan} onChange={(e) => setItemEan(e.target.value)} />
                </div>
                <div className="col-sm-1 align-self-end">
                    <button type="button" className="btn btn-primary" onClick={handleCreateItem}>Cadastrar</button>
                </div>
            </div>

            <div className="mt-3 row justify-content-center">
                <h1 className="text-center my-3">Estoque</h1>
                <div className="row gap-5 mb-4">
                    <input type="text" className="form-control col" placeholder="Filtrar por nome" onChange={handleFilterNameChange} />
                    <input type="text" className="form-control col" placeholder="Filtrar por tipo" onChange={handleFilterTypeChange} />
                    <input type="text" className="form-control col" placeholder="Filtrar por setor" onChange={handleFilterSectorChange} />
                </div>
                <div style={{ height: '600px' }}>
                    <div className="h-100 overflow-y-auto border ">
                        <table className="table table-striped table-bordered table-hover m-0">
                            <thead>
                                <tr>
                                    <th className="col">Nome</th>
                                    <th className="col">EAN</th>
                                    <th className="col">Setor</th>
                                    <th className="col">Tipo</th>
                                    <th className="col" style={{ width: "95px"}}>Tamanho</th>
                                    <th className="col">Quantidade</th>
                                    <th className="col" style={{ width: "175px"}}>Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/*Filter by name, type and sector*/}
                                {sortedEstoque.filter((item: Item) => item.name.toLowerCase().includes(filtroName.toLowerCase()) &&
                                    item.type.toLowerCase().includes(filtroType.toLowerCase()) &&
                                    item.sector.toLowerCase().includes(filtroSector.toLowerCase()))
                                    .map((item: Item) => (
                                        <tr key={item.id} className="align-middle">
                                            <td>{item.name}</td>
                                            <td>{item.ean}</td>
                                            <td>{item.sector}</td>
                                            <td>{item.type}</td>
                                            <td className="text-center">{item.size}</td>
                                            <td className="text-center">{item.quantity}</td>
                                            <td>
                                                <button className="btn btn-primary me-3" onClick={() => navigate(`/item/${item.id}`)}>Editar</button>
                                                <button className="btn btn-danger" onClick={() => handleDeleteItem(item.id ?? 0)}>Excluir</button>
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            <div className="d-flex justify-content-evenly text-center">
                <div className='border rounded p-3 m-3'>
                    <h4>Fazer o Download do Estoque</h4>
                    <button className="btn btn-primary" onClick={handleExportCSV}>Exportar CSV</button>
                </div>
            </div>
        </div>
    )
}

export default Estoque;