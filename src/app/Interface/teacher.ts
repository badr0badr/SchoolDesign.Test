import { NumberValueAccessor } from "@angular/forms";

export interface StudentForClassView {
    id: number;
    name: string;
}
export interface Role {
    id: number;
    role: string;
}
export interface AssignTeacherView {
    id: number;
    teacherName: string;
    subjectName: string;
    classId: string;
}
export interface TeacherClassesView {
    id: number;
    classId: number;
    classFullId: string;
    subjectName: string;
    subjectId: number;
    level: number;
}
export interface TeacherView {
    id: number;
    name: string;
    subjects: StudentForClassView[];
}
export interface FinishClassDashView {
    classId: number;
    classFullId: string;
    teacherName: string;
    weekChecked: FinishClassDashViewWeeks[];
}
export interface FinishClassDashDataView {
    weeks: string[];
    data: FinishClassDashView[];
}
export interface FinishClassDashViewWeeks {
    weekId: number;
    check: boolean;
}
export interface SubjectMapDetails {
    reportName: string;
    report: string;
    totalLegalShare: number;
    totalCurrentShare: number;
    totalClasses: number;
    totalResult: number;
    tMap: MapDetails[];
}

export interface MapDetails {
    teacherName: string;
    title: string;
    legalShare: number;
    classes: string[];
    currentShare: number;
    result: number;

}

export interface TitleShareView {
    title: string;
    legalShare: Number;
    totalTeachers: number;
    totalLegalShare: number;
    totalCurrentShare: number;
}
export interface TitleShareViewData {
    reportName: string;
    data: TitleShareView[];
}

export interface SubjectClassShareView {
    className: string;
    shareData: {
        subjectName: string;
        shareAmount: number;
    }[]
}

export interface ClassShareForSubject {
    totalShare: number;
    reportName: string;
    tShare: CShareView[];
}
export interface CShareView {
    className: string;
    legalShare: Number;
    classNumber: number;
}



// -- GetAvrageView --//
export interface GetAvrageView {
    subjectNames: string[];
    classes: classData[];
}

export interface classData {
    classId: number;
    classFullId: string;
    subjects: SubjectData[];
}

export interface SubjectData {
    subjectId: number;
    persent: number;
    weekName: string;

}

export interface GetAvrageViewDetails {
    level: number;
    students: StudentData[];
}
export interface StudentData {
    studentName: string;
    review: number;
    behavior: number;
    homework: number;
    activity: number;
    missions: number;
    oral: number;
    classwork: number;
    total: number;
}


export interface GetAvrageViewDetails {
    level: number;
    students: StudentData[];
}
export interface StudentData {
    studentName: string;
    review: number;
    behavior: number;
    homework: number;
    activity: number;
    missions: number;
    oral: number;
    classwork: number;
    total: number;
}

export interface CertificateSettingData {
    id: number;
    className: string;
    weekId: number;
    weekName: string;
    month: string;
    startExam: boolean;
    startCertificates: boolean;
}
export interface AdvErrorResponce {
    status: number;
    message: string;
    data: string[];
}



// preparing-exam

export interface PreparingExam {
    reportName: string;
    modelNames: string[];
    classes: preparingExamClasses[]
}

export interface preparingExamClasses {

    classFullId: number;
    totalStudents: number;
    marge: number;
    viewMarge: number;
    models: number[];
}