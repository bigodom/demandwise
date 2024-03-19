import { useEffect, useState } from "react";
import { Item } from "../../types/Item";
import { useNavigate } from "react-router-dom";
import api from "../../services/useApi";

const Estoque: React.FC = () => {
    const [estoque, setEstoque] = useState<Item[]>([]);
    const [filtro, setFiltro] = useState('');
    const [sortOrder] = useState('asc');
    const navigate = useNavigate();

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const res = await api.get('/getitems');
            console.log(res.data);
            setEstoque(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleFilterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setFiltro(event.target.value)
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
            console.log(data);
            await api.post('/item', data);
            fetchItems();
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="container">
            <div className="row g-3 mt-3">
                <h2 className="text-center">Cadastrar Item</h2>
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

            <div className="mt-5 row justify-content-center">
                <h1 className="text-center my-3">Estoque</h1>
                <div className="row gap-5">
                    <input type="text" className="form-control col" placeholder="Filtrar por nome" value={filtro} onChange={handleFilterChange} />
                    <input type="text" className="form-control col" placeholder="Filtrar por tipo" value={filtro} onChange={handleFilterChange} />
                    <input type="text" className="form-control col" placeholder="Filtrar por setor" value={filtro} onChange={handleFilterChange} />
                </div>
                <table className="table mt-3">
                    <thead>
                        <tr>
                            <th scope="col">Nome</th>
                            <th scope="col">Quantidade</th>
                            <th scope="col">Tipo</th>
                            <th scope="col">Setor</th>
                            <th scope="col">Tamanho</th>
                            <th scope="col">EAN</th>
                            <th scope="col">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedEstoque.filter((item: Item) => item.name.toLowerCase().includes(filtro.toLowerCase())).map((item: Item) => (
                            <tr key={item.id} className="align-middle">
                                <td>{item.name}</td>
                                <td>{item.quantity}</td>
                                <td>{item.type}</td>
                                <td>{item.sector}</td>
                                <td>{item.size}</td>
                                <td>{item.ean}</td>
                                <td>
                                    <button className="btn btn-primary" onClick={() => navigate(`/item/${item.id}`)}>Editar</button>
                                    <button className="btn btn-danger" onClick={() => handleDeleteItem(item.id)}>Excluir</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Estoque;