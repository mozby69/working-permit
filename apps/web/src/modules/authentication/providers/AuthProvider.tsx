"use client";

import { useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import type { AuthenticatedUser, PermissionName } from "@repo/shared";

import { AuthContext } from "../context/AuthContext";
import { Authme, LogoutService } from "../services/auth.service";
import { disconnectSocket } from "@/lib/socket/socket-client";

const AUTH_USER_QUERY_KEY = ["auth", "me"] as const;

export function AuthProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const queryClient = useQueryClient();

    const {
        data: user = null,
        isPending,
        refetch,
    } = useQuery({
        queryKey: AUTH_USER_QUERY_KEY,
        queryFn: async (): Promise<AuthenticatedUser | null> => {
            try {
                const response = await Authme();
                return response.data;
            } catch {
                return null;
            }
        },
        retry: false,
        staleTime: 5 * 60 * 1000,
    });

    const isAuthenticated = user !== null;
    const isAuthReady = !isPending;

    const refreshUser = useCallback(async () => {
        await refetch();
    }, [refetch]);

    const login = useCallback(
        (authenticatedUser: AuthenticatedUser) => {
            queryClient.setQueryData(
                AUTH_USER_QUERY_KEY,
                authenticatedUser
            );

            const roles = authenticatedUser.roles.map((role) =>
                role.toUpperCase()
            );

            if (roles.includes("ADMIN")) {
                router.replace("/admin/access-control");
                return;
            }

            if (roles.includes("BRANCH")) {
                router.replace("/branch");
                return;
            }

            if (roles.includes("COORDINATOR")) {
                router.replace("/workingPermit");
                return;
            }

            if (roles.includes("CHECKER")) {
                router.replace("/workingPermit");
                return;
            }
            if (roles.includes("FINAL_APPROVER")) {
                router.replace("/workingPermit");
                return;
            }
             if (roles.includes("FIRST_APPROVER")) {
                router.replace("/workingPermit");
                return;
            }
            if (roles.includes("TROUBLESHOOTER")) {
                router.replace("/workingPermit");
                return;
            }
             if (roles.includes("USER")) {
                router.replace("/workingPermit");
                return;
            }

            router.replace("/");
        },
        [queryClient, router]
    );

 const logout = useCallback(async () => {
    try {
        await LogoutService();
    } catch (error) {
        console.error("Logout failed:", error);
    } finally {
        // Disconnect the current user's Socket.IO connection
        disconnectSocket();

        // Clear authentication state
        queryClient.setQueryData(
            AUTH_USER_QUERY_KEY,
            null
        );

        // Clear cached data belonging to the previous user
        queryClient.removeQueries({
            queryKey: ["notifications"],
        });

        queryClient.removeQueries({
            queryKey: ["working-permits"],
        });

        // Redirect to login
        router.replace("/login");
    }
}, [queryClient, router]);


    const hasRole = useCallback(
        (role: string) => {
            if (!user) {
                return false;
            }

            return user.roles.some(
                (userRole) =>
                    userRole.toUpperCase() === role.toUpperCase()
            );
        },
        [user]
    );

    const hasPermission = useCallback(
        (permission: PermissionName): boolean => {
            return user?.permissions.includes(permission) ?? false;
        },
        [user]
    );

    const value = useMemo(
        () => ({
            user,
            isAuthenticated,
            isAuthReady,
            login,
            logout,
            hasRole,
            refreshUser,
            hasPermission,
        }),
        [
            user,
            isAuthenticated,
            isAuthReady,
            login,
            logout,
            hasRole,
            refreshUser,
            hasPermission,
        ]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}