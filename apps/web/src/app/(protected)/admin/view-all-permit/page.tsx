import RoleGuard from "@/components/guards/RoleGuard";
import ViewAllPermit from "@/modules/admin/view-all-permit/views/ViewAllPermit";


export default function AccessControlPage() {
    return (
        <RoleGuard roles={["ADMIN"]}>
            <ViewAllPermit />
        </RoleGuard>
    );
}