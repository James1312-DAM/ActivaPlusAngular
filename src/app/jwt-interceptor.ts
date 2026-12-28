import { HttpInterceptorFn } from '@angular/common/http';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  // Se obtiene el token guardado al iniciar sesión
  const token = sessionStorage.getItem("token");
  if (token) {
    const reqWithToken = req.clone({
      setHeaders: {
        // El backend espera el formato: "Authorization: Bearer <token>"
        Authorization: `Bearer ${token}`,
      }
    });
    return next(reqWithToken);
  }
  return next(req); // Sin token, la petición sigue igual
};