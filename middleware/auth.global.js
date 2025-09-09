export default defineNuxtRouteMiddleware((to, from) => {
  const isAuthenticated = useState('isAuthenticated', () => false)

  // Si la page nécessite une auth et que l'utilisateur n'est pas connecté
  if (to.path === '/dashboard' && !isAuthenticated.value) {
    return navigateTo('/') // 🔒 redirige vers login
  }
})
