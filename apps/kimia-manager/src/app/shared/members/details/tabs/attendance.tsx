'use client';

import { Member } from "@core/types/member";
import ScheduleList from "@shared/appointment/dashboard/schedule-list";
import AppointmentTodo from "@shared/appointment/dashboard/appointment-todo";

export default function Attendance({member}: { member?: Member }) {
    return (
        <div className="grid grid-cols-12 gap-6 @container @[59rem]:gap-7 3xl:gap-8">
            <ScheduleList className="col-span-full @[59rem]:col-span-7 @[90rem]:col-span-6" />
            <AppointmentTodo className="col-span-full @[59rem]:col-span-5 @[90rem]:col-span-3" />
        </div>
    );
}