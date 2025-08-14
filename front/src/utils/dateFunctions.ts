const dateToISO = (date: Date) => {
    return new Date(date).toISOString();
}

const formatDate = (dateString: string) => {
    const [data] = dateString.split('T');
    const [year, month, day] = data.split('-');
    return `${day}/${month}/${year}`;
};

export { dateToISO, formatDate };