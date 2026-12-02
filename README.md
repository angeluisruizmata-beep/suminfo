# Sitio Web Corporativo SUMINFO & Catálogo de Productos

**SUMINFO — Suministros Informáticos ZM Betancourt, F.P.**  
*"No instalamos software, implementamos soluciones"*

Sitio web moderno desarrollado con fondo claro, diseño responsivo, alta velocidad de carga y una arquitectura modular que reúne toda la información estratégica de la presentación corporativa (`SUMINFO.pptx`), el sitio oficial (`https://suminfo.webnode.com.ve/`) y la ficha técnica de **PesaPlus v1.2** (`PesaPlus - Software de Pesaje.pdf`).

---

## 🚀 Características Principales del Sitio Web

1. **Diseño Moderno y Fondo Claro:**
   - Paleta de colores luminosa basada en tonos neutros suaves (`#f8fafc`, `#ffffff`), azul tecnológico corporativo (`#1d4ed8`, `#2563eb`) y acentos esmeralda y ámbar.
   - Tipografía moderna con Google Fonts (`Outfit` para encabezados y `Plus Jakarta Sans` para lectura óptima).
   - Sombras suaves, microinteracciones, efectos glassmorphism y diseño 100% responsivo para móviles, tablets y monitores ultrawide.

2. **Estructura de Secciones:**
   - **Topbar Corporativo:** Ubicación (Puerto Ordaz, Venezuela), teléfonos directos, correos y distintivo de más de 20 años de experiencia.
   - **Barra de Navegación Sticky:** Logo con isotipo corporativo transparente, enlaces de navegación con detector de sección activa y botón de cotización.
   - **Hero Section de Alto Impacto:** Propuesta de valor central, métricas clave (20+ años, 100% a medida, 60% ahorro en pesaje), botones de llamada a la acción y tarjeta flotante con vista previa de PesaPlus.
   - **Filosofía y Quiénes Somos:** Manifiesto del Ing. Angel Luis Ruiz ("La necesidad real no es comprar más software, sino una correcta implementación"), principios de negocio y presentación del liderazgo IT.
   - **Servicios Especializados:** Filtros por categoría (Sistemas Administrativos Profit Plus / a2, Software a la Medida, Línea de Gestión GES, Infraestructura y Servidores).
   - **Catálogo de Productos:**
     - **Showcase Destacado PesaPlus v1.2:** Software especializado para balanza romana industrial con captura serial RS232 en tiempo real, pesaje dual entrada/salida, boletas oficiales personalizables y reportes auditables en Excel.
     - **Galería Interactiva:** Alternancia fluida entre capturas de pantalla reales (Pesaje Dual, Boleta Oficial, Reportes Excel, Catálogos Maestros).
     - **Otros Productos:** GesHerramientas, GesAsistencia, GesActivos, GesCombustible, MediQ Clínicas y Desarrollo a la Medida.
   - **Metodología de 5 Fases:** Diagnóstico, Parametrización, Migración Segura, Capacitación y Acompañamiento Continuo.
   - **Clientes que Confían en SUMINFO:** Respaldo de empresas atendidas (DM Industrial, Rodamientos DOYMA, Roraima Motors, Surauto, Guayana Plaza Century 21, Construamerica, etc.).
   - **Material Informativo & Brochures:** Descarga directa del Folleto Oficial PesaPlus en PDF y visualización de infografías corporativas.
   - **Cotizador Rápido Interactivo:** Selector de servicios con generación automática de mensaje para WhatsApp.
   - **Preguntas Frecuentes (FAQ):** Acordeón interactivo con dudas comunes sobre compatibilidad de básculas, servidores y ERPs.
   - **Contacto Directo:** Datos de Ing. Angel Luis Ruiz e Ing. Zulema Betancourt, formulario con envío a WhatsApp y botón flotante 24/7.
   - **Modal de Ficha Técnica:** Tabla de especificaciones de hardware y arquitectura para PesaPlus v1.2.

---

## 📁 Estructura del Proyecto

```text
PaginaSUMINFO/
├── index.html                           # Estructura HTML5 semántica y accesible
├── iniciar_servidor_local.bat           # Acceso rápido en Windows para servidor local
├── README.md                            # Documentación del proyecto
├── assets/
│   ├── css/
│   │   └── styles.css                   # Hoja de estilos moderna, variables CSS y responsive
│   ├── js/
│   │   └── main.js                      # Funcionalidad interactiva en Vanilla JS
│   ├── docs/
│   │   └── pesaplus-software-pesaje.pdf # Folleto técnico descargable de PesaPlus
│   └── images/
│       ├── logo.png                     # Logotipo corporativo con fondo transparente
│       ├── logo.jpeg                    # Logotipo original
│       ├── pesaplus-hero.jpeg           # Arte conceptual principal de PesaPlus
│       ├── imagen1.jpeg                 # Folleto comercial vertical
│       ├── imagen2.jpeg                 # Infografía cuadrada de soluciones
│       └── pesaplus/                    # Capturas extraídas de PesaPlus
│           ├── pesaplus-dual.jpg        # Pantalla de pesaje dual automatizado
│           ├── pesaplus-boleta.png      # Formato de boleta de pesaje oficial
│           ├── pesaplus-reportes.png    # Módulo de reportes y exportación a Excel
│           ├── pesaplus-choferes.png    # Catálogo maestro de conductores
│           ├── pesaplus-vehiculos.png   # Ficha de unidades de transporte
│           ├── pesaplus-transporte.png  # Catálogo de transportistas
│           └── pesaplus-productos.png   # Catálogo de rubros
```

---

## 💻 Cómo Visualizar la Página Web

### Opción 1: Apertura Directa en el Navegador
Haga doble clic sobre el archivo [index.html](file:///d:/Mios/Desarrollos/PaginaSUMINFO/index.html). Se abrirá de inmediato en Chrome, Edge, Firefox o cualquier navegador moderno sin requerir dependencias adicionales.

### Opción 2: Servidor Local en Windows (Recomendado)
Haga doble clic en el archivo [iniciar_servidor_local.bat](file:///d:/Mios/Desarrollos/PaginaSUMINFO/iniciar_servidor_local.bat) o ejecute en la consola:
```powershell
python -m http.server 8000
```
Y visite `http://localhost:8000` en su navegador.
