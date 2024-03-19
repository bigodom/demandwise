import prisma from '../../database/client.js'

async function createCabinet(req, res) {
    const { number, size, sector, situation, date, employeeId } = req.body;

    try {
        const newCabinet = await prisma.cabinet.create({
            data: {
                number,
                size,
                sector,
                situation,
                date,
                employeeId
            }
        });

        res.json(newCabinet);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function getCabinet(req, res) {
    const { number } = req.params;

    try {
        const cabinet = await prisma.cabinet.findUnique({
            where: {
                number: parseInt(number)
            }
        });

        res.json(cabinet);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function getCabinets(req, res) {
    try {
        const cabinets = await prisma.cabinet.findMany();

        res.json(cabinets);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function updateCabinet(req, res) {
    const { number } = req.params;
    const { size, sector, situation, date, employeeId } = req.body;

    try {
        const cabinet = await prisma.cabinet.update({
            where: {
                number: parseInt(number)
            },
            data: {
                size,
                sector,
                situation,
                date,
                employeeId
            }
        });

        res.json(cabinet);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

async function deleteCabinet(req, res) {
    const { number } = req.params;

    try {
        const cabinet = await prisma.cabinet.delete({
            where: {
                number: parseInt(number)
            }
        });

        res.json(cabinet);
    }
    catch (error) {
        res.json({ error: error.message });
    }
}

export {
    createCabinet,
    getCabinet,
    getCabinets,
    updateCabinet,
    deleteCabinet
}
