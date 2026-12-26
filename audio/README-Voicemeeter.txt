B-1 + MiniFuse — Voicemeeter Banana

Respaldo: Voicemeeter-B1-radio-2026-12-26.xml. Los archivos .ah4session anteriores son de otra herramienta y se conservan.

Restauración: instalar Voicemeeter Banana y controladores MiniFuse; reiniciar si se solicita.
En Voicemeeter: Menu > Load Settings > Voicemeeter-B1-radio-2026-12-26.xml.
Elegir MiniFuse en Hardware Input 1 y la salida deseada en A1 si los dispositivos no se reconectan.
En Windows: micrófono Voicemeeter Output B1; salida Voicemeeter Input (VAIO).
Activar Menu > Run on Windows Startup y comprobar micrófono y salida.

B-1: mono, B1 activado y A1 apagado. Ajustes de tono y dinámica: ver XML.
B1 apagado en las demás entradas para no mezclar el audio del Sistema con la voz.

El XML no guarda los ajustes de Windows, Discord ni la ganancia física de la interfaz.
Copiar el XML fuera del PC antes de reinstalar. La carpeta local no se sincroniza por sí sola.
Discord: entrada predeterminada (B1); salida Voicemeeter Input; ganancia automática desactivada; cancelación de eco activada; supresión Krisp.
VAIO: A1 activado y B1 apagado. A1 puede ir a MiniFuse; para auriculares directos al PC, elegir Realtek en A1.

Equalizer APO (Windows)
Respaldo: EqualizerAPO-B1-radio-2026-12-26.txt. Instalar Equalizer APO y, en Configurator, seleccionar solo la captura Voicemeeter Output B1 (MIC PROCESADO). Reiniciar si lo solicita.
Guardar una copia del config.txt existente. Copiar el respaldo  a C:\Program Files\EqualizerAPO\config\config.txt.
ReaFIR y RNNoise están desactivados. Verificar filtros y señal en Configuration Editor y probar la voz en la app de destino.