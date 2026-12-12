# La misma página

Prototipo en español para revisar los créditos de un cortometraje en un mismo dispositivo o mediante enlaces individuales. Funciona sin instalar dependencias.

## Probar en dos minutos

1. Descargá el proyecto, extraé los archivos y abrí `index.html` en un navegador de escritorio con almacenamiento local habilitado.
2. Agregá dos nombres con sus roles. Cada participante revisa su entrada y pulsa **Aprobar mi crédito**.
3. Editá el rol de una persona. Su crédito vuelve a pendiente y la otra aprobación se conserva.
4. Aprobá nuevamente el crédito corregido y descargá la lista en texto, lista para copiar en el editor de video.

## Datos y alcance

El proyecto usa HTML, CSS y JavaScript. Guarda una sola lista en el almacenamiento local del navegador. Usá una pestaña a la vez. Las aprobaciones son informales: cualquier persona con acceso al dispositivo puede cambiar la lista. Borrar los datos del navegador elimina el borrador. El archivo de texto exportado conserva los créditos finales.

## Revisión desde el celular

Serví estos archivos en un alojamiento web estático con HTTPS. Para probar por Wi-Fi, también podés ejecutar `python -m http.server 8000` desde la carpeta del proyecto y abrir en la computadora la dirección IP local de esa computadora con el puerto 8000 (por ejemplo, `http://192.168.1.10:8000`). El celular debe poder acceder a esa misma dirección. La lista se guarda por dirección y navegador.

1. En la lista, pulsá **Compartir revisión** y enviá el enlace por mensaje privado.
2. El participante ve su nombre y rol. Al pulsar **Aprobar mi crédito**, recibe un código para devolver por mensaje.
3. En la computadora original, pulsá **Registrar código** en esa fila y pegalo. Al editar el nombre o el rol, esa fila vuelve a pendiente y se descarta el código anterior.

Cada enlace contiene una copia del nombre y rol y permite aprobar esa versión a quien lo reciba. Un enlace anterior sigue mostrando el texto original. El equipo tiene que enviar uno nuevo después de una corrección. No hay sincronización automática ni verificación de identidad.

## Licencia

MIT. Ver LICENSE.
