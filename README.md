# 🏍️ Moto Guía para Principiantes

Guía interactiva (PWA) para personas que están aprendiendo a manejar moto. Eliges tu **cilindrada** (no la marca ni el modelo) y obtienes consejos de arranque, cambios, frenado, semáforos, ciudad, autopista, lluvia, rampas, indumentaria, mantenimiento y más.

> ⚠️ Contenido educativo. No sustituye un curso práctico certificado, el manual de tu moto ni la ley local. Los consejos marcados `needsVerification` tienen datos incompletos.

## Funciones
- Selector de cilindrada (7 grupos) y ayuda «No sé cuál es mi cilindrada».
- Panel con 20 temas y detalle de cada consejo (pasos, por qué, analogía, error común, fuentes).
- Simulación de trayecto narrada.
- Checklist T-CLOCS guardado en el dispositivo.
- Repasar: quiz y tarjetas.
- Búsqueda, guardados y progreso.
- Tabla de equipo y de mantenimiento.
- PWA: instalable y con modo sin conexión.

## Ejecutar en local
```bash
git clone https://github.com/sebascapuchino/moto-guia-principiantes.git
cd moto-guia-principiantes
python3 -m http.server 8080
```
Abre http://localhost:8080 (el service worker requiere `localhost` o HTTPS).

## Desplegar
**GitHub Pages:** Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.

**Vercel:** Import Project → selecciona el repo → Framework: *Other* → Deploy (sin build).

## Datos
Todo el contenido está en `data/tips.json`:
```json
{ "classes": [], "topics": [], "tips": [], "gearTable": [], "maintenanceSchedule": [], "practicePlan": [] }
```
Cada consejo tiene `classId` (o `all`), `topicId`, `steps`, `why`, `analogy`, `commonMistake`, `safetyLevel`, `confidence`, `needsVerification` y `sources`.

## Contribuir
Ver [CONTRIBUTING.md](CONTRIBUTING.md). Para reportar un dato incorrecto usa la plantilla *Reportar consejo incorrecto*.

## English summary
A free, offline-capable PWA (vanilla JS, no build step) that gives beginner motorcyclists safety-first tips by engine-displacement class. Content lives in `data/tips.json`, with sources and trust levels. Educational only.

## Licencia
MIT. Ver [LICENSE](LICENSE).
