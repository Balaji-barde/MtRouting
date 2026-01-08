export interface Iusers {


    id: string;
    username: string;
    fullName: string;
    email: string;
    role: "User" | "Manager" | "Admin";
    phone: number;
    imageUrl: string;
    isActive: boolean;
}