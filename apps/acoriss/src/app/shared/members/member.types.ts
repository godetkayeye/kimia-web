import { Member } from "@/types/member";

export interface Option {
    value: string;
    label: string;
}

export interface CreateMemberFormProps {
    id?: string;
    member?: Member;
    className?: string;
}

export interface FormBlockProps {
    title: string;
    description?: string;
    className?: string;
    children: React.ReactNode;
}

export const getSixMonthsFromNow = () => {
    const date = new Date();
    date.setMonth(date.getMonth() + 6);
    return date;
};

export const defaultValues: Partial<Member> = {
    firstname: '',
    lastname: '',
    postname: '',
    phone: '',
    email: '',
    workPhone: '',
    workEmail: '',
    jobTitle: '',
    employeeId: '',
    office: '',
    biography: '',
    note: '',
    skills: [],
    certifications: [],
    tags: [],
    //startDate: new Date(),
    //endDate: getSixMonthsFromNow(),
    isActive: true,
};