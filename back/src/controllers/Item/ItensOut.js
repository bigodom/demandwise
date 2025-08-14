import prisma from "../../database/client.js";

async function giveItem(req, res) {
    const { employeeId, itemId, quantity } = req.body;

    const verifyItem = await prisma.item.findUnique({
        where: {
            id: itemId
        }
    });

    if (!verifyItem) {
        //retorne o status 400
        return res.status(400);
    }

    try {
        const newItem = await prisma.withdrawal.create({
            data: {
                employeeId,
                itemId,
                quantity
            }
        });
        //update item quantity
        const item = await prisma.item.findUnique({
            where: {
                id: itemId
            }
        });

        const updatedItem = await prisma.item.update({
            where: {
                id: itemId
            },
            data: {
                quantity: {
                    decrement: quantity
                }
            }
        });

        res.json(newItem);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function returnItem(req, res) {
    const { id } = req.params;

    try {
        const item = await prisma.withdrawal.delete({
            where: {
                id: parseInt(id)
            }
        });

        res.json(item);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function returnItemAndAddQuantity(req, res) {
    const { id } = req.params;

    try {
        const item = await prisma.withdrawal.findUnique({
            where: {
                id: parseInt(id)
            }
        });

        const updatedItem = await prisma.item.update({
            where: {
                id: item.itemId
            },
            data: {
                quantity: {
                    increment: item.quantity // Subtrai a quantidade devolvida da quantidade atual do item
                }
            }
        });

        const deletedItem = await prisma.withdrawal.delete({
            where: {
                id: parseInt(id)
            }
        });

        res.json(deletedItem);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function getItensOut(req, res) {
    const { id } = req.params;

    try {
        const itensOut = await prisma.withdrawal.findMany({
            where: {
                employeeId: parseInt(id)
            },
            include: {
                item: {
                    select: {
                        name: true
                    }
                }
            }
        });

        res.json(itensOut);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function getWithdrawals(req, res) {
    try {
        const withdrawals = await prisma.withdrawal.findMany();

        res.json(withdrawals);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function getWithdrawalsOut(req, res) {
    try {
        const withdrawals = await prisma.withdrawal.findMany({
            include: {
                item: {
                    select: {
                        name: true
                    }
                },
                employee: {
                    select: {
                        name: true
                    }
                }
            }
        });

        res.json(withdrawals);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function getWithdrawalsOutPlus(req, res) {
    try {
        const withdrawals = await prisma.withdrawal.findMany({
            include: {
                item: {
                    select: {
                        name: true,
                        sector: true,
                        type: true
                    }
                },
                employee: {
                    select: {
                        name: true,
                        department: true
                    }
                }
            }
        });

        res.json(withdrawals);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function updateWithdrawal(req, res) {
    const { id } = req.params;
    const { quantity, withdrawalDate } = req.body;

    try {
        const withdrawal = await prisma.withdrawal.update({
            where: {
                id: parseInt(id)
            },
            data: {
                quantity,
                withdrawalDate
            }
        });

        res.json(withdrawal);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function getItemOut(req, res) {
    const { id } = req.params;

    try {
        const itemOut = await prisma.withdrawal.findUnique({
            where: {
                id: parseInt(id)
            },
            include: {
                item: {
                    select: {
                        name: true
                    }
                }
            }
        });

        res.json(itemOut);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function getAllWithdrawals(req, res) {
    try {
        const allWithdrawal = await prisma.allWithdrawal.findMany({})

        res.json(allWithdrawal);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function createWithdrawal(req, res) {
    const {
        withdrawalDate,
        itemId,
        itemName,
        itemType,
        itemSector,
        itemSize,
        itemEan,
        quantity,
        employeeName,
        employeeId,
        employeeRole,
        employeeCompany,
        employeeDepartment,
      } = req.body;

    try {
        const newWithdrawal = await prisma.allWithdrawal.create({
            data: {
                withdrawalDate: withdrawalDate,
                itemId: Number(itemId),
                itemName,
                itemType,
                itemSector,
                itemSize: itemSize || null,
                itemEan: itemEan || null,
                quantity: Number(quantity),
                employeeName,
                employeeId: Number(employeeId),
                employeeRole,
                employeeCompany,
                employeeDepartment,
            },
        });

        return res.status(201).json(newWithdrawal);
    } catch (error) {
        res.json({ error: error.message });
    }
}

export {
    getItensOut,
    giveItem,
    returnItem,
    returnItemAndAddQuantity,
    getWithdrawals,
    getWithdrawalsOut,
    updateWithdrawal,
    getItemOut,
    getWithdrawalsOutPlus,
    getAllWithdrawals,
    createWithdrawal
};