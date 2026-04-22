# **App Name**: ConsultaTel

## Core Features:

- Acceso por Token y Validación: Extrae el token de acceso de la URL, lo valida contra Firestore y gestiona el acceso a las reclamaciones asociadas. Muestra una pantalla de error clara si el token es inválido o ha expirado.
- Lista de Reclamaciones: Presenta una lista de todas las reclamaciones vinculadas a un token válido, mostrando ID, tipo de servicio, estado actual con codificación de color visual, y fecha de última actualización. Permite la navegación a los detalles de la reclamación.
- Seguimiento Detallado con Línea de Tiempo: Muestra una línea de tiempo interactiva y adaptable con los estados del proceso (Abierto, En gestión, Escalado, Resuelto, Finalizado/Cancelado). Destaca el estado actual y visualiza claramente los pasos completados y pendientes, con descripciones y, si disponibles, marcas de tiempo. Se adapta a móviles y desktops.
- Actualizaciones en Tiempo Real: Utiliza listeners en tiempo real de Firestore (onSnapshot) para asegurar que el estado de la reclamación se actualiza automáticamente si el usuario tiene la aplicación abierta, sin necesidad de recargar la página.
- Gestión de Decisión de Resolución: Cuando el estado de la reclamación es 'Resuelto', presenta una sección con el resumen de la propuesta y opciones ('Aceptar resolución', 'Cancelar reclamación'), incluyendo un modal de confirmación antes de la decisión final, que luego se persiste en Firestore.
- Información Detallada de Reclamación: Proporciona secciones expandibles para una descripción completa del problema, un historial de notas o actualizaciones, y un bloque de contacto/ayuda relevante para la reclamación.
- Manejo Integral de Estados de Error y Carga: Muestra mensajes claros y pantallas dedicadas para situaciones como token inválido, fallos de conexión o cuando no se encuentran reclamaciones, además de un indicador de carga durante la recuperación de datos.

## Style Guidelines:

- Esquema de color principal: Un azul corporativo (#1D64C9) que inspira confianza y profesionalidad, funcionando como el acento principal para elementos activos y resaltados.
- Color de fondo: Un neutro suave y muy claro con un matiz azulado (#F3F5F6) que proporciona un lienzo limpio y minimalista.
- Color de acento: Un tono aguamarina fresco y complementario (#79CBD2) utilizado para elementos interactivos secundarios y como color analógico para agregar profundidad.
- Color de éxito: Un verde controlado (#29A329) para indicar estados de proceso completados, proporcionando una señal visual clara y positiva.
- Color de advertencia: Un ámbar vibrante (#F49D25) para estados de alerta o situaciones que requieren atención específica, como una escalada.
- Color de error/cancelación: Un rojo restringido (#D92626) para marcar estados negativos o procesos cancelados, usado con prudencia para mantener un tono profesional.
- Fuentes tipográficas: Se utilizará 'Inter' (sans-serif) tanto para titulares como para el cuerpo del texto, aportando una estética moderna, limpia y altamente legible que es ideal para interfaces de usuario informativas y profesionales.
- Iconografía: Iconos limpios y estilizados que complementen el seguimiento del estado, con un énfasis en los iconos de verificación para pasos completados y marcadores distintivos para el estado actual. El estilo se inspirará en interfaces de seguimiento de paquetería para una comprensión instantánea.
- Diseño general: Interfaz responsiva y móvil-first, organizada en tarjetas con esquinas redondeadas y sutiles elevaciones. La pantalla se estructura con un encabezado principal, una tarjeta de resumen en la parte superior, seguida por el módulo central de la línea de tiempo, y tarjetas de detalle secundarias. Predominan los separadores limpios y espaciados adecuados para facilitar la lectura y el uso táctil.
- Animaciones: Transiciones sutiles para los cambios de estado en la línea de tiempo, para una experiencia de usuario fluida y receptiva. Se incluirán animaciones para la apertura y cierre de modales de confirmación, mejorando la interacción del usuario.