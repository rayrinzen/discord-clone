// middleware.ts
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextRequest } from 'next/server';

// 1. Определяем публичные роуты (этот синтаксис верен)
const isPublicRoute = createRouteMatcher([
  '/', 
  '/api/uploadthing(.*)',
  '/api/webhooks(.*)',
  '/sign-in(.*)', 
  '/sign-up(.*)', 
  '/setup(.*)', 
]);

export default clerkMiddleware(async (auth, req) => { // ✅ ДОБАВЛЯЕМ async
    const request = req as NextRequest;
    
    const authData = await auth(); 

  
    if (!authData.userId && !isPublicRoute(request)) {
    
        return authData.redirectToSignIn(); 
    }
    // Для всех остальных случаев (авторизован или публичный роут) - пропускаем
    // Возвращаем undefined, чтобы продолжить обработку запроса
});

export const config = {
  // Ваш матчер (оставляем как есть)
  matcher: [
    '/((?!.+\\.[\\w]+$|_next).*)', 
    '/', 
    '/(api|trpc)(.*)',
  ],
};