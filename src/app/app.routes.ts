import { Routes } from '@angular/router';
import { Login } from '../paginas/login/login';
import { Registro } from '../paginas/registro/registro';
import { Actividades } from '../paginas/actividades/actividades';
import { ActividadDetalle } from '../paginas/actividad-detalle/actividad-detalle';
import { Noticias } from '../paginas/noticias/noticias';
import { NoticiaDetalle } from '../paginas/noticia-detalle/noticia-detalle';
import { Perfil } from '../paginas/perfil/perfil';
import { MisSolicitudes } from '../paginas/mis-solicitudes/mis-solicitudes';
import { AdminActividades } from '../paginas/admin-actividades/admin-actividades';
import { AdminActividadForm } from '../paginas/admin-actividad-form/admin-actividad-form';
import { AdminSolicitudes } from '../paginas/admin-solicitudes/admin-solicitudes';
import { AdminComentarios } from '../paginas/admin-comentarios/admin-comentarios';
import { AdminNoticias } from '../paginas/admin-noticias/admin-noticias';
import { AdminUsuarios } from '../paginas/admin-usuarios/admin-usuarios';
import { Terminos } from '../paginas/terminos/terminos';

export const routes: Routes = [
    // Ruta vacía como el inicio
    { path: '', component: Actividades },

    // Públicas
    { path: 'login', component: Login },
    { path: 'registro', component: Registro },
    { path: 'actividades', component: Actividades },
    { path: 'actividades/:id', component: ActividadDetalle },
    { path: 'noticias', component: Noticias },
    { path: 'noticias/:id', component: NoticiaDetalle },
    { path: 'terminos', component: Terminos },

    // Usuario
    { path: 'perfil', component: Perfil },
    { path: 'mis-solicitudes', component: MisSolicitudes },

    // Administrador
    { path: 'admin/actividades', component: AdminActividades },
    { path: 'admin/actividades/nueva', component: AdminActividadForm },
    { path: 'admin/actividades/:id', component: AdminActividadForm },
    { path: 'admin/solicitudes', component: AdminSolicitudes },
    { path: 'admin/comentarios', component: AdminComentarios },
    { path: 'admin/noticias', component: AdminNoticias },
    { path: 'admin/usuarios', component: AdminUsuarios }
];