import { StudentScoreData } from "./score";

export interface SendData {
    request:any;
    token:string;
}
export interface ResponseDataView {
    status:number;
    message:string;
    data:string;
}


//
export interface MonitotGradesDetails {
    subjects: string[];
    classes:  ClassMonitotGradesDetails[];
}

export interface ClassMonitotGradesDetails {
    classId:   number;
    className: string;
    subjects:  SubjectMonitotGradesDetails[];
}

export interface SubjectMonitotGradesDetails {
    subjectId: number;
    status:    number;
}
export interface MonitotGradesDataDetails {
    teacherName: string;
    teacherId:number;
    classFullId: string;
    classId:number;
    subjectName: string;
    subjectId:number;
    level:number;
    weekId:number;
    scores:  StudentScoreData[];
}

export interface MonitotExamGradesDataDetails {
    teacherName: string;
    teacherId:number;
    classFullId: string;
    classId:number;
    subjectName: string;
    subjectId:number;
    scores:  StudentExamScoreData[];
}
export interface StudentExamScoreData {
    name: string;
    exam: number;
    preAbsent: boolean;
}