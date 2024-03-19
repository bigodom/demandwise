import prisma from "../../database/client.js";

async function giveItem(req, res) {
    const { employeeId, itemId, quantity } = req.body;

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
                quantity: item.quantity - quantity
            }
        });

        res.json(newItem);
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
                employee: {
                    select: {
                        name: true
                    }
                },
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

export { 
    getItensOut,
    giveItem
};