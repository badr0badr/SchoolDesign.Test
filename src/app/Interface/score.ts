import { SafeUrl } from '@angular/platform-browser';

export interface IdNumberNameView {
    id: number;
    name: string;
}

export interface TeacherTitleView {
    id: number;
    title: string;
    shareAmount1_2: number;
    shareAmount3: number;
    shareAmount4: number;
}
export interface IdStringNameView {
    id: string;
    name: string;
}
export interface DailySuperView {
    classId: string;
    day1: string;
    day2: string;
    day3: string;
    day4: string;
    day5: string;
    day6: string;
}

export interface SchoolSharePowerview {
    totalShare: number;
    tShare: SharePowerview[];
}

export interface SharePowerview {
    teacherName: string;
    title: string;
    titleDate: Date;
    legalShare: number;

}

export interface StudentScoreData {
    id: number;
    name: string;
    review: number;
    behavior: number;
    homework: number;
    activity: number;
    missions: number;
    oral: number;
    classwork: number;
    absent: number;
    preAbsent: boolean;
    level:number
}
export interface StudentScoreDataSend {
    teacherClassesId: number;
    month: number;
    weekId: number;
    studentScores: StudentScoreData[];
}
export interface GetAllAbsentDataView {
    lessonNumber: string;
    data: AllAbsentView[];
}
export interface AllAbsentView {
    id: number;
    teacherName: string;
    absent: string;
    classId: number;
    classFullId: string;
}

export interface ClassStudentsView {
    id: number;
    name: string;
    gender: string;
    religion: string;
    status: string;
    margeType: string;
}

export interface MainAllAbsentView {
    h: TopTable[];
    g: TopTable[];
    f: TopTable[];
    data: AllAbsentView[];
}
export interface TopTable {
    totalStudent: number;
    totalAbsent: number;
    totalExist: number;
    present: number;
    name: string;
}
export interface PIVOT_ROW {
    classId: number;
    classFullId: string;
    records: {
        lessonNumber: string;
        teacherName: string;
        absent: string,
        id: number,
        classId: number,
        classFullId: string,
        lesson: number
    }[];
}
export interface AbsentDataView {
    id: number;
    studentName: string;
    isExist: boolean;
    totalAbsent: number;
    level: number;
}
export interface ScoreForPreAbsentData {
    scoreId: number;
    studentName: string;
    classFullId: string;
    weekName: string;
    subjectName: string;
    level: number;
    review: number;
    behavior: number;
    homework: number;
    activity: number;
    missions: number;
    oral: number;
    classwork: number;
}
export interface GetAllStudentStaticsSchoolData {
    reportName:string;
    totalMale: number;
    totalFemale: number;
    totalMuslim: number;
    totalCruchin: number;
    totalNew: number;
    totalStay: number;
    totalFreze: number;
    totalStudents: number;
    levels: GetAllStudentStaticsLevelsData[];
}

export interface GetAllStudentStaticsLevelsData {
    levelName: string;
    totalMale: number;
    totalFemale: number;
    totalMuslim: number;
    totalCruchin: number;
    totalNew: number;
    totalStay: number;
    totalFreze: number;
    totalStudents: number;
    grades: GetAllStudentStaticsGradesData[];
}
export interface GetAllStudentStaticsGradesData {
    gradeName: string;
    totalMale: number;
    totalFemale: number;
    totalMuslim: number;
    totalCruchin: number;
    totalNew: number;
    totalStay: number;
    totalFreze: number;
    totalStudents: number;
    classes: GetAllStudentStaticsClassesData[];
}

export interface GetAllStudentStaticsClassesData {
    className: string;
    classId: number;
    totalMale: number;
    totalFemale: number;
    totalMuslim: number;
    totalCruchin: number;
    totalNew: number;
    totalStay: number;
    totalFreze: number;
    totalStudents: number;
}
export interface StudentAbsentData {
    id: number;
    name: string;
    isExist: boolean
}
export interface ClassExamData {
    month: number;
    monthName: string;
    students: StudentScoreData[];
}
export interface ExamAbsentData {
    month: number;
    monthName: string;
    teachers: IdNumberNameView[];
    classes:ExamAbsentDataClass[];
}
export interface ExamAbsentDataClass {
    id: number;
    name: string;
    subjects: IdNumberNameView[];
}

export interface StudentMirror {
    studentId: number;
    studentName: string;
    margeType:string;
    placeNumber:number;
    examTemplte:number;
    schoolName:string;
    className:string;
    subjectName:string;
    hallNumber:string;
    qrCode:number[];
}
export interface StudentMirrorView {
    studentId: number;
    studentName: string;
    margeType:string;
    placeNumber:number;
    examTemplte:number;
    schoolName:string;
    className:string;
    subjectName:string;
    hallNumber:string;
    qrCode:string | SafeUrl;
}
export interface ExamTempleteModelData{
className:string;
mainModels:IdNumberNameView[];
margeModels:IdNumberNameView[];
visionModels:IdNumberNameView[];
}