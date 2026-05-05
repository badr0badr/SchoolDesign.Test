export interface LogIn {
    id: string;
    password: string;
}
export interface User {
    id: number;
    name: string;
    role: string;
    roleName: string;
    token: string;
    schoolId: number;
    role2: string;
    role2Name: string;
    hasSupervision: boolean;
    mainSubject: number;
    hasQuiltyControl: boolean;
}
export interface UserClaims {
    id: string;
    role: string;
}
export interface Users {
    id: number;
    name: string;
    role: string;
}
export interface ProfileView {
    id: number;
    schoolId: number;
    mangerId: number;
    name: string;
    roleName: string;
    schoolName: string;
    mangerName: string;
    classes: string[];
    managed: string[];
    subjects: string[];
}