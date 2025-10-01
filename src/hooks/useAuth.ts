import { useAuthStore } from "../stores/authStore";

export function useCheckPermission(permission: string): boolean {
  const user = useAuthStore((state) => state.auth?.user);
  if (!user) return false;
  const userPermissions = (user as any).permissions as string[] | undefined;
  if (!userPermissions) return false;
  return userPermissions.includes(permission);
}
