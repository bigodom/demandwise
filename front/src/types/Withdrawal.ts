export type Withdrawal = {
    id: number;
    withdrawalDate: string;
    quantity: number;
    itemId: number;
    employeeId: number;
    item: {
        name: string;
    };
    employee: {
        name: string;
    };
}