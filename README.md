# Todo App - Angular

Una aplicación de lista de tareas desarrollada con Angular que demuestra conocimientos del framework.

## 🚀 Características

- ✅ **Agregar tareas**: Formulario para crear nuevas tareas
- ✅ **Editar tareas**: Doble clic para editar tareas existentes
- ✅ **Marcar como completadas**: Checkbox para marcar/desmarcar tareas
- ✅ **Eliminar tareas**: Botón para eliminar tareas individuales
- ✅ **Filtros**: Ver todas, pendientes o completadas
- ✅ **Estadísticas**: Contador de tareas totales, pendientes y completadas
- ✅ **Acciones masivas**: Marcar todas como completadas o limpiar completadas
- ✅ **Persistencia**: Los datos se guardan en LocalStorage
- ✅ **Responsive**: Diseño adaptativo con Bootstrap

## 🛠️ Tecnologías Utilizadas

- **Angular 18+** - Framework principal
- **TypeScript** - Lenguaje de programación
- **Bootstrap 5** - Framework CSS
- **SCSS** - Preprocesador CSS
- **Angular Signals** - Sistema de reactividad
- **Angular Standalone Components** - Componentes independientes

## 📋 Funcionalidades Implementadas

### Componentes Angular Demostrados:

- ✅ **Componentes Standalone** - Arquitectura moderna de Angular
- ✅ **Signals** - Sistema de reactividad de Angular 18+
- ✅ **Computed Properties** - Propiedades calculadas reactivas
- ✅ **Input/Output** - Comunicación entre componentes
- ✅ **Services** - Lógica de negocio centralizada
- ✅ **Dependency Injection** - Inyección de dependencias
- ✅ **Forms** - Formularios reactivos y template-driven
- ✅ **Pipes** - Transformación de datos (DatePipe)
- ✅ **Directivas** - *ngFor, *ngIf, \*ngClass
- ✅ **LocalStorage** - Persistencia de datos

### Patrones de Diseño:

- ✅ **Service Pattern** - Separación de lógica de negocio
- ✅ **Component Communication** - Comunicación padre-hijo
- ✅ **State Management** - Gestión de estado con Signals
- ✅ **Reactive Programming** - Programación reactiva

## 🚀 Cómo Ejecutar

### Prerrequisitos

- Node.js (versión 18 o superior)
- npm o yarn

### Instalación

1. **Clonar el repositorio**

   ```bash
   git clone <url-del-repositorio>
   cd angular-project/angular-app
   ```

2. **Instalar dependencias**

   ```bash
   npm install
   ```

3. **Instalar Bootstrap** (si no está instalado)

   ```bash
   npm install bootstrap
   ```

4. **Ejecutar la aplicación**

   ```bash
   ng serve
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:4200
   ```

## 📁 Estructura del Proyecto

```
src/app/
├── components/
│   ├── todo-form/          # Formulario para agregar tareas
│   ├── todo-item/          # Componente individual de tarea
│   └── todo-list/          # Lista principal de tareas
├── models/
│   └── todo.ts            # Interfaz del modelo Todo
├── services/
│   └── todo.ts            # Servicio para gestión de tareas
├── app.component.ts       # Componente principal
├── app.html              # Template principal
└── app.scss              # Estilos globales
```

## 🎯 Funcionalidades de la App

### Gestión de Tareas

- **Agregar**: Escribe una tarea y presiona Enter o clic en "Agregar"
- **Editar**: Doble clic en cualquier tarea para editarla
- **Completar**: Marca el checkbox para marcar como completada
- **Eliminar**: Clic en el botón de eliminar (🗑️)

### Filtros

- **Todas**: Muestra todas las tareas
- **Pendientes**: Solo tareas no completadas
- **Completadas**: Solo tareas completadas

### Acciones Masivas

- **Marcar todas**: Marca todas las tareas pendientes como completadas
- **Limpiar**: Elimina todas las tareas completadas

### Estadísticas

- **Total**: Número total de tareas
- **Pendientes**: Tareas por completar
- **Completadas**: Tareas finalizadas
- **Progreso**: Porcentaje de completado

## 🔧 Comandos Útiles

```bash
# Desarrollo
ng serve

# Construcción para producción
ng build

# Ejecutar tests
ng test

# Linting
ng lint

# Generar componente
ng generate component components/nombre-componente

# Generar servicio
ng generate service services/nombre-servicio
```

## 📱 Responsive Design

La aplicación está completamente optimizada para todos los dispositivos:

### 📱 **Móviles** (320px - 767px)

- Layout vertical optimizado
- Botones de tamaño táctil
- Formulario en columna única
- Estadísticas apiladas verticalmente
- Texto adaptativo en botones
- Navegación simplificada

### 📱 **Tablets** (768px - 1023px)

- Layout híbrido responsivo
- Botones de filtro adaptativos
- Estadísticas en fila horizontal
- Formulario optimizado para pantalla táctil

### 💻 **Desktop** (1024px+)

- Layout horizontal completo
- Todas las funcionalidades visibles
- Interacciones de hover
- Espaciado optimizado

### 🖥️ **Pantallas Grandes** (1400px+)

- Contenido centrado y limitado
- Estadísticas más grandes
- Mejor aprovechamiento del espacio

## 🎨 Personalización

Los estilos se pueden personalizar en:

- `src/app/app.scss` - Estilos globales
- `src/app/components/*/component.scss` - Estilos por componente

## 📚 Conceptos Angular Demostrados

Esta aplicación demuestra conocimientos en:

1. **Arquitectura Angular Moderna**

   - Standalone Components
   - Signals y Computed Properties
   - Dependency Injection

2. **Gestión de Estado**

   - Servicios con Signals
   - Estado reactivo
   - Persistencia con LocalStorage

3. **Componentes y Comunicación**

   - Input/Output properties
   - Event binding
   - Two-way data binding

4. **Formularios**

   - Template-driven forms
   - Validaciones
   - Event handling

5. **Directivas y Pipes**

   - Estructurales (*ngFor, *ngIf)
   - De atributo (\*ngClass)
   - Pipes integrados (DatePipe)

6. **Estilos y UX**
   - Bootstrap integration
   - SCSS personalizado
   - Responsive design
   - Animaciones CSS

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.
