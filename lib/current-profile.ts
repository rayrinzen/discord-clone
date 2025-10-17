import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

// ✅ 1. Делаем функцию асинхронной
export const currentProfile = async () => {
  
  // ✅ 2. Используем await для получения объекта аутентификации
  // (Это устраняет ошибку подчеркивания, вызванную as any)
  const { userId } = await auth(); 

  // console.log("CLERK_AUTH_CHECK: userId:", userId); // <-- (Удалено логирование)

  if (!userId) {
    return null; 
  }

  const profile = await db.profile.findUnique({
    where: { userId },
  });

  // console.log("PRISMA_PROFILE_FOUND:", !!profile); // <-- (Удалено логирование)

  return profile;
};