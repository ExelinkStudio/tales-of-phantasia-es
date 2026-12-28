# Cómo usar ExeLink Parches v2.0.1

Elegí tu plataforma para descargar la app. Necesitás tu propia copia del juego. El parcheador procesa tu archivo en el dispositivo y guarda el resultado por separado.

| Plataforma | Requisitos | Descargar |
| :--- | :--- | :--- |
| Windows x64 | .NET Framework y Microsoft Edge WebView2 Runtime | [EXE portátil · 2,8 MiB](https://exelinkstudio.github.io/tales-of-phantasia-es/descargas/exelink-parches-v2.0.1/ExeLink-Parches-Windows-x64.exe) |
| Android | Android 8.0 o posterior con WebView actualizado | [APK · 2,9 MiB](https://exelinkstudio.github.io/tales-of-phantasia-es/descargas/exelink-parches-v2.0.1/ExeLink-Parches-Android.apk) |

[Ver la interfaz de Windows](https://exelinkstudio.github.io/tales-of-phantasia-es/assets/parches-v2-windows.png?v=201) · [Ver la interfaz de Android](https://exelinkstudio.github.io/tales-of-phantasia-es/assets/parches-v2-android.png?v=201) · [Verificar las descargas](../SHA256SUMS.txt)

## Parches de ExeLink Studio

1. **Windows**. Abrí el EXE portátil. En **Android**, instalá el APK descargado de la página del estudio y abrí la app. Reservá espacio para el original, el parche y las copias temporales.
2. En **ExeLink Studio**, pulsá **Elegir ROM o ISO**. Si tu archivo está en un ZIP o RAR, extraelo primero.
3. Seleccioná la ROM o ISO original. La app comprueba su contenido. Si hay varias traducciones compatibles, elegí el juego que querés obtener.
4. Pulsá **Aplicar parche**. En Windows elegí dónde guardar la copia antes del proceso. En Android esperá a que aparezca el selector de destino y confirmá el guardado.
5. Cuando veas **Juego guardado**, abrí el archivo nuevo en tu emulador o transferilo a tu consola.

### Actualizaciones y uso sin conexión

**Si ya tenés la app v2.0**, descargá la v2.0.1 una vez para ver las etiquetas de las betas. Si ya aplicaste la v0.1 de Narikiri Dungeon 2 o 3, podés seguir jugando con la misma ROM traducida.

El catálogo se consulta al iniciar la app y al tocar **Actualizar**. Las novedades aparecen cuando se publican sus datos de compatibilidad. Para actualizar una traducción, repetí los pasos con tu original limpio. Una consulta del catálogo no modifica tus juegos guardados.

La primera descarga de un parche de PSP o una versión nueva requiere conexión. Si el parche verificado sigue en la caché del dispositivo, podés reutilizarlo sin descargarlo otra vez.

### GBA · Narikiri Dungeon 2 y 3

La app incluye las dos traducciones **Beta v0.1**. Cada juego requiere su propia ROM japonesa original en formato `.gba`. Podés aplicar estas versiones sin conexión. Ambas traducciones siguen en desarrollo.

## Parche manual

1. Entrá en **Parche manual** y pulsá **Elegir juego** para seleccionar el original compatible con el parche.
2. Pulsá **Elegir parche** y buscá tu archivo local. También podés usar parches de otros autores.
3. Pulsá **Aplicar parche** y elegí un destino nuevo. El modo manual funciona sin conexión.

Admite XDelta/VCDIFF con tabla estándar, sin compresión secundaria y con ventanas de hasta 16 MiB. Para BPS, IPS y UPS, el límite es de 128 MiB por archivo. Los parches IPS no verifican la versión de origen. Comprobá la edición que pide el autor.

## Base compatible con los dos parches

**Una sola ISO original para los dos juegos.** Usá tu copia limpia de **Tales of Phantasia - Narikiri Dungeon X (Japan)** para PSP (disco ULJS00293). La edición japonesa incluye Narikiri Dungeon X y Tales of Phantasia: Cross Edition; por eso **los dos parches usan exactamente el mismo archivo original**.

No necesitás una ROM japonesa distinta de Cross Edition, ni tenés que aplicar los parches uno encima del otro. No uses un archivo CSO ni una ISO ya modificada.

| Característica | Valor |
| :--- | :--- |
| Formato | ISO |
| Tamaño exacto | 1.171.161.088 bytes |
| SHA-256 | `C77F8B5C53531471FBE6E770AC623C1B1470A88F2C21341821139002906AD137` |

Aunque el nombre del archivo puede variar, el tamaño y la huella deben coincidir.

### Descargas opcionales para el modo manual

| Archivo de entrada | Parche | Nombre de salida sugerido |
| :--- | :--- | :--- |
| ISO japonesa original ULJS00293 | [`Narikiri-Dungeon-X-ES-v0.6.xdelta`](https://github.com/ExelinkStudio/tales-of-phantasia-es/releases/download/narikiri-v0.6/Narikiri-Dungeon-X-ES-v0.6.xdelta) | `Narikiri Dungeon X ES v0.6.iso` |
| ISO japonesa original ULJS00293 | [`Cross-Edition-ES-v0.5.xdelta`](https://github.com/ExelinkStudio/tales-of-phantasia-es/releases/download/cross-v0.5/Cross-Edition-ES-v0.5.xdelta) | `Cross Edition ES v0.5.iso` |

**Para tener ambos juegos:** aplicá Narikiri al original, guardá su ISO y luego elegí de nuevo el original japonés (no el resultado de Narikiri). Aplicá Cross y guardalo con otro nombre. Cada parche produce una ISO independiente. No sobrescribas la base ni combines parches.

## Verificar el resultado
| ISO generada | Tamaño | SHA-256 |
| :--- | ---: | :--- |
| Narikiri Dungeon X v0.6 | 1.116.188.672 bytes | `F0C72F2153AAE7551FEE0C0CD35163A1F63DF6AA6219D040609EA70AD62D8872` |
| Cross Edition v0.5 | 351.836.160 bytes | `4AEF970518333792C4100422D317789240950B76C32C34D0C68513F0A7C1DBA0` |

En Windows podés comprobar SHA-256 con PowerShell:

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath "C:\ruta\archivo.iso"
```

Los parches se distribuyen en formato xdelta/VCDIFF sin compresión secundaria, con sumas de comprobación. No son compatibles con cualquier revisión o archivo modificado.

## Actualizar
Para obtener otra versión, tocá **Actualizar** y volvé a aplicar la traducción a la **ISO japonesa limpia**. Conservá tus partidas normales guardadas dentro de PSP/SAVEDATA y hacé una copia de seguridad. No se garantiza que un estado rápido del emulador creado con una compilación anterior sea compatible: cargá desde el menú Continuar siempre que sea posible.

Si la aplicación informa que el archivo no coincide o el emulador detecta un fallo, no fuerces el archivo. Confirmá los hashes, desactivá trucos/plugins y reportá el dispositivo y los pasos para reproducir el problema.

## Adjuntar una partida

Si el error ocurre durante el juego, nos ayuda mucho recibir una partida guardada **justo antes del fallo**. Así podemos repetir tus pasos y probar la corrección. Si no tenés una partida a mano, igual podés [reportar el error](https://github.com/ExelinkStudio/tales-of-phantasia-es/issues/new?template=reporte.yml).

1. **Buscá el guardado.** En PSP o PPSSPP, abrí `PSP/SAVEDATA` y buscá la carpeta de esa partida. El nombre empieza por `ULJS00293`. Si hay varias, compará la fecha y la hora con las del menú **Continuar**.
2. **Prepará el ZIP.** Comprimí una copia de esa carpeta completa, con todos sus archivos. Conservá el original. Si solo tenés un guardado rápido de PPSSPP, comprimí el archivo `.ppst` correspondiente de `PSP/PPSSPP_STATE` e indicá la versión exacta del emulador.
3. **Revisá el contenido antes de subirlo.** El reporte y sus adjuntos serán públicos. Dejá fuera la ISO, las demás partidas y cualquier dato personal.
4. **[Abrí el formulario de error](https://github.com/ExelinkStudio/tales-of-phantasia-es/issues/new?template=reporte.yml)** y adjuntá el ZIP de hasta 25 MB en **Partida guardada antes del error**. Indicá qué hacer después de cargarla, por ejemplo, a qué lugar entrar o con qué personaje hablar.

Si no encontrás la carpeta, consultá [dónde guarda las partidas PPSSPP](https://www.ppsspp.org/docs/troubleshooting/my-saves-wont-load/).
