# 🤝 Contribuciones al Proyecto

Gracias por tu interés en contribuir al proyecto 🎉  
Para mantener un flujo de trabajo ordenado y seguro, sigue las siguientes normas:

---

## Flujo de trabajo

### 1️⃣ Crea una rama a partir de `master`

```bash
git checkout master
git pull origin master
git checkout -b feature/iniciales/nombre-de-tu-feature
```

### 2️⃣ Realiza tus cambios

-   Sigue el estándar de código establecido.
-   Asegúrate de probar localmente tus cambios antes de subirlos.

### 3️⃣ Crea un Pull Request (PR)

-   Sube tu rama al repositorio remoto:
    ```bash
    git push origin feature/iniciales/nombre-de-tu-feature
    ```
-   Luego crea un Pull Request hacia `master`.

---

## ✅ Reglas de integración

-   🔒 La rama `master` está protegida: **no se permite push directo**.
-   ✅ Todos los cambios deben pasar por un **Pull Request**.
-   🧪 Los PR deben **pasar los "Status Checks"** (validación automática del build).
-   👀 Se recomienda que al menos **una persona revise tu PR** antes de hacer merge.

---

## 🔍 Validaciones automáticas

GitHub Actions se encarga de:

-   Instalar dependencias
-   Compilar el proyecto
-   Verificar que no haya errores de build

---

## 📦 Deploy automático

Una vez que el PR sea aprobado y mergeado a `master`:

-   El sistema ejecuta un deploy automático a producción vía cPanel usando SSH.

---

## 🧱 Nombres de ramas sugeridos

| Tipo de cambio      | Prefijo sugerido |
| ------------------- | ---------------- |
| Nueva funcionalidad | `feature/`       |
| Corrección de error | `fix/`           |
| Mejora o refactor   | `refactor/`      |
| Hotfix urgente      | `hotfix/`        |

Ejemplo:

```
feature/descarga-liquidaciones
fix/bug-login-invalid-password
```

---

## Buenas prácticas

-   Usa mensajes de commit claros y concisos.
-   Agrupa cambios relacionados en un solo PR.
-   Evita subir archivos innecesarios (usa `.gitignore`).

---

¡Gracias por contribuir y hacer que este proyecto sea mejor!
