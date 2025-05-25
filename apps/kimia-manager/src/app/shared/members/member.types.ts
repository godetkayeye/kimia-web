import { Member, MemberStatus } from "@core/types/member";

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
    firstname: 'John',
    lastname: 'Doe',
    postname: 'JD',
    phone: '+33612345678',
    email: 'john.doe@example.com',
    workPhone: '+33612345679',
    workEmail: 'j.doe@company.com',
    jobTitle: 'Développeur Full Stack',
    employeeId: 'EMP123',
    office: 'Paris',
    biography: 'Développeur passionné avec plus de 5 ans d\'expérience',
    note: 'Excellentes compétences en React et Node.js',
    skills: ['React', 'TypeScript', 'Node.js'],
    certifications: ['AWS Certified Developer', 'RNCP Niveau 7'],
    tags: ['Frontend', 'Backend', 'DevOps'],
    startDate: new Date(),
    endDate: getSixMonthsFromNow(),
    isActive: true,
    status: MemberStatus.ACTIVE,
};
