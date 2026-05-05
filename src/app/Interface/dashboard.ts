export interface StudentWeeklyReportData {
    id: number;
    name: string;
    review: number;
    behavior: number;
    homework: number;
    total: number;
}
export interface GetWeeklyReport {
    reportName:string;
    weeklyReport:StudentWeeklyReportData[];
}
export interface GetMonthlyReport {
    reportName:string;
    monthlyReport:MonthlyReportData[];
}
export interface MonthlyReportData {
    studentName: string;
    exam: number;
    weeks: MonthlyReportWeek[]
}
export interface MonthlyReportWeek {
    weekName: string;
    review: number;
    behavior: number;
    homework: number;
    total: number;
}
export interface GetAverageReport {
    reportName:string;
    averageReport:AverageReportData[];
}
export interface AverageReportData {
    name: string;
    review: number;
    behavior: number;
    homework: number;
    total: number;
    exam: number;
    allTotal: number;
}
export interface Get5BehaviorView {
    month: number;
    classId: string;
    classFullId: string;
    students:Student5BehaviorView[];
}
export interface Student5BehaviorView {
    studentId: number;
    studentName: string;
    studentDays:StudentDayDetails[];
}
export interface StudentDayDetails {
    day: number;
    name: string;
    isExist: number;
    reason:string;
}
export interface VacationView {
    id: number;
    startDate: string;
    endDate: string;
    reason: string;
}
export interface SubjectAverageMonthReport {
  subjectName: string;
  review: number;
  behavior: number;
  homework: number;
  total: number;
  exam: number;
}

export interface AllAverageMonthReport {
  studentName: string;
  classFullId: string;
  report: SubjectAverageMonthReport[];
}

export interface GetAllAverageMonthReport {
  reportName: string;
  averageReport: AllAverageMonthReport[];
}