import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { ion } from 'starlight-ion-theme';

// https://astro.build/config
export default defineConfig({
  site: 'https://louisescher.github.io',
  base: '/starlight-ion-theme',
  integrations: [starlight({
    title: 'Inovasoft',
    logo: {
      dark: './src/assets/Logo1.png',
      light: './src/assets/Logo1.png',
    },
    social: {
      github: 'https://github.com/louisescher/starlight-ion-theme'
    },
    sidebar: [
      {
        label: 'Inicio',
        link: '/'
      },
      {
        label: 'Descripción del Sistema',
        link: '/descripcion/',
        badge: {
          variant: 'tip',
          text: 'Lectura'
        }
      },
      {
        label: 'Módulo de Login',
        link: '/login/',
      },
      {
        label: 'Carga de entorno de usuario autenticado',
        link: '/autenticado/',
      },
      {
        label: 'Dashboard Principal',
        link: '/principal/',
      },
      {
        label: 'Gestion de usuarios',
        link: '/usuarios/',
      },
      {
        label: 'Gestion de roles',
        link: '/rol/',
      },
      {
        label: 'Gestion de Permisos',
        link: '/perusuarios/',
      },
       {
        label: 'Gestion de Productos',
        link: '/productos/',
      },
         {
        label: 'Gestion de Categorias',
        link: '/categorias/',
      },
         {
        label: 'Gestion de Inventario',
        link: '/inventario/',
      },
         {
        label: 'Gestion de Solicitudes',
        link: '/solicitudes/',
      },
         {
        label: 'Gestion de Detalle de la solicitud',
        link: '/detallesolicitud/',
      },
         {
        label: 'Gestion de Entrega Material',
        link: '/entregamaterial/',
      },
         {
        label: 'Gestion de Movimientos',
        link: '/movimientos/',
      },
         {
        label: 'Estadisticas de productos',
        link: '/estadistiproductos/',
      },
         {
        label: 'Estadisticas de usuarios',
        link: '/estadistiusuarios/',
      },
         {
        label: 'Estadisticas de sitios',
        link: '/estadistisitios/',
      },
         {
        label: 'Gestion de Municipios',
        link: '/municipios/',
      },
         {
        label: 'Gestion de Sedes',
        link: '/sedes/',
      },
          {
        label: 'Gestion de Sitios',
        link: '/sitios/',
      },
          {
        label: 'Gestion de Tipo de sitios',
        link: '/tipositio/',
      },
          {
        label: 'Gestion de Centros de formacion',
        link: '/centros/',
      },
           {
        label: 'Gestion de Titulados',
        link: '/titulados/',
      },
            {
        label: 'Gestion de Fichas de formacion',
        link: '/fichas/',
      },
             {
        label: 'Gestion de Areas',
        link: '/area/',
      },
       {
        label: 'Requerimientos funcionales ',
        items: [
          { label: 'Gestion Admin', link: '/adminrequerimiento/' },
          { label: 'Gestión de Productos', link: '/gestionproductos/' },
          { label: 'Gestión de Solicitudes', link: '/gestionsolicitudes/' },
          { label: 'Modulo de Estadisticas', link: '/moduloestadisticas/' },
          { label: 'Modulo de Reportes', link: '/moduloreportes/' },
          { label: 'Gestión de Ubicacion', link: '/gestionubicacion/' },
          { label: 'Gestión de Formacion', link: '/gestionformacion/' },
          { label: 'Alertas y Notificaciones', link: '/alertas/' },
        ],
        badge: {
          variant: 'note',
          text: 'Requerimientos'
        }
      },
        {
        label: 'Requerimientos No funcionales ',
        items: [
          { label: 'Rendimiento', link: '/rendimiento/' },
          { label: 'Usabilidad', link: '/usabilidad/' },
          { label: 'Confiabilidad', link: '/confiabilidad/' },
          { label: 'Seguridad', link: '/seguridad/' },
          { label: 'Mantenibilidad', link: '/mantenibilidad/' },
          { label: 'Portabilidad', link: '/portabilidad/' },
          { label: 'Tecnologías Frontend', link: '/frontend/' },
          { label: 'Tecnologías Backend', link: '/backend/' },
          { label: 'Estándares', link: '/estandares/' },
          { label: 'Escalabilidad', link: '/escalabilidad/' },
        ],
        badge: {
          variant: 'note',
          text: 'Requerimientos'
        }
      },
        {
        label: 'Diagramas del sistema',
        items: [
          { label: 'Diagrama Entidad Relacion', link: '/diagrama-entidad-relacion/' },
          { label: 'Diagrama Logico', link: '/diagrama-logico/' },
          { label: 'Diagrama Fisico', link: '/diagrama-fisico/' },
          { label: 'Diagrama de Clases', link: '/diagrama-clases/' },
          { label: 'Diagrama de Secuencia', link: '/diagrama-secuencia/' },
          { label: 'Diagrama de Casos de Uso', link: '/diagrama-casos-uso/' },        
        ],
        badge: {
          variant: 'note',
          text: 'Diagramas'
        }
      },
      {
        label: 'API y Endpoints',
        items: [
          { label: 'Áreas', link: '/areas/' },
          { label: 'Categorías de Productos', link: '/categoriasproductos/' },
          { label: 'Centro de Formación', link: '/centroformacion/' },
          { label: 'Detalle de Solicitud', link: '/detallesolicitudapi/' },
          { label: 'Entrega de Material', link: '/entregamaterialapi/' },
          { label: 'Fichas de Formación', link: '/fichasformacionapi/' },
          { label: 'Inventario', link: '/inventarioapi/' },
          { label: 'Módulos', link: '/modulosapi/' },
          { label: 'Movimientos', link: '/movimientosapi/' },
          { label: 'Municipios', link: '/municipiosapi/' },
          { label: 'Opciones', link: '/opcionesapi/' },
          { label: 'Permisos', link: '/permisosapi/' },
          { label: 'Productos', link: '/productosapi/' },
          { label: 'Roles', link: '/rolesapi/' },
          { label: 'Sedes', link: '/sedesapi/' },
          { label: 'Sitios', link: '/sitiosapi/' },
          { label: 'Solicitudes', link: '/solicitudesapi/' },
          { label: 'Tipo Sitio', link: '/tipositioapi/' },
          { label: 'Titulados', link: '/tituladosapi/' },
          { label: 'Usuarios', link: '/usuariosapi/' },
        ],
        badge: {
          variant: 'note',
          text: 'Backend'
        }
      },
    ],
    customCss: [
      '@fontsource-variable/space-grotesk/index.css',
      '@fontsource/space-mono/400.css',
      '@fontsource/space-mono/700.css',
      './src/styles/global.css'
    ],
    lastUpdated: true,
    pagination: false,
    plugins: [
      ion({
        icons: {
          iconDir: './src/icons',
        },
      })
    ]
  })],
  output: "static"
});
