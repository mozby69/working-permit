import {
    LayoutDashboard,
    Users,
    ClipboardList,
    Settings,
    File,
    CircleDashed
} from "lucide-react";

import { NavigationItem } from "@/types/navigation.types";
import { ROUTES } from "@/constants/route.constants";

export const navigation: NavigationItem[] = [
    {
        title: "Management",
        href: ROUTES.ADMIN.ACCESS_CONTROL,
        icon: LayoutDashboard,
        roles: ["ADMIN"],
    },
    {
        title: "Dashboard",
        href: ROUTES.ADMIN.DASHBOARD,
        icon: ClipboardList,
        roles: ["ADMIN"],
    },
    {
        title: "View All Permit",
        href: ROUTES.ADMIN.VIEW_ALL_PERMIT,
        icon: File,
        roles: ["ADMIN"],
    },
    
    {
        title: "Settings",
        href: ROUTES.UNAUTHORIZED, // temporary
        icon: Settings,
        roles: ["SUPER_ADMIN"],
    },
    {
        title: "Working Permit",
        href: ROUTES.USER.WORKING_PERMIT,
        icon: File,
        roles: ["COORDINATOR","CHECKER","FIRST_APPROVER","FINAL_APPROVER","TROUBLESHOOTER","USER"],
    },
      {
        title: "Branch Working Permits",
        href: ROUTES.BRANCH.WORKING_PERMIT,
        icon: ClipboardList,
        roles: ["BRANCH"],
        },


        {
        title: "Ongoing Permit",
        href: ROUTES.USER.ONGOING_PERMIT,
        icon: CircleDashed,
        roles: ["FIRST_APPROVER","FINAL_APPROVER"],
    },
];