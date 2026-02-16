# 📤 Pasos para Subir a GitHub

## 1️⃣ Crear un repositorio en GitHub

1. Abre [github.com/new](https://github.com/new)
2. Dale un nombre al repositorio: `lateral-app`
3. Añade una descripción (opcional): `"Kanban Task Management App - React + TypeScript"`
4. Elige "Public" o "Private" según prefieras
5. NO marques "Initialize this repository with a README" (ya tienes uno)
6. Haz clic en "Create repository"

GitHub te mostrará los comandos a usar.

---

## 2️⃣ Configurar Git Localmente

Ejecuta estos comandos en la carpeta del proyecto:

```bash
# Configurar usuario (solo primera vez)
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"

# Verificar que está bien configurado
git config --global --list
```

---

## 3️⃣ Inicializar el Repositorio Local

```bash
cd e:\Work\Lateral\lateral-app

# Inicializar git (si aún no está inicializado)
git init

# Ver estado
git status
```

---

## 4️⃣ Añadir los Archivos

```bash
# Añadir todos los archivos (excepto los en .gitignore)
git add .

# Verificar qué se va a subir
git status
```

**Deberías ver algo como:**
```
Changes to be committed:
  new file:   README.md
  new file:   src/App.tsx
  new file:   src/constants/index.ts
  [etc...]
```

---

## 5️⃣ Hacer el Primer Commit

```bash
git commit -m "Initial commit: Task Board application with React, TypeScript and Vite"
```

---

## 6️⃣ Conectar con GitHub

```bash
# Reemplaza USERNAME con tu usuario de GitHub
# Reemplaza REPOSITORY con el nombre del repositorio

git remote add origin https://github.com/USERNAME/REPOSITORY.git

# Verificar que está conectado
git remote -v
```

**Salida esperada:**
```
origin  https://github.com/USERNAME/REPOSITORY.git (fetch)
origin  https://github.com/USERNAME/REPOSITORY.git (push)
```

---

## 7️⃣ Subir a GitHub

```bash
# Subir la rama main (o master, según GitHub)
git branch -M main
git push -u origin main
```

**Una vez que lo hayas hecho la primera vez, para futuras subidas:**
```bash
git add .
git commit -m "Descripción del cambio"
git push
```

---

## 📋 Resumen de Comandos (después del setup inicial)

```bash
# Ver cambios
git status

# Añadir cambios
git add .

# Hacer commit
git commit -m "Descripción corta del cambio"

# Subir a GitHub
git push

# Ver historial
git log --oneline
```

---

## 🔑 Autenticación en GitHub

Si GitHub pide credenciales:

### Opción A: Token de Acceso Personal (Recomendado)
1. Ve a [github.com/settings/tokens](https://github.com/settings/tokens)
2. Crea un nuevo token:
   - Nombre: "Git Access"
   - Expiración: 90 días (o más)
   - Permisos: Marca `repo` (full control of private repositories)
3. Copia el token
4. Cuando Git pida contraseña, pega el token

### Opción B: SSH (Avanzado)
```bash
# Generar clave SSH
ssh-keygen -t ed25519 -C "tu@email.com"

# Copiar la clave pública
Get-Content $PROFILE\.ssh\id_ed25519.pub | Set-Clipboard

# Ir a https://github.com/settings/keys y agregar la clave
# Luego clona con: git clone git@github.com:USERNAME/REPOSITORY.git
```

---

## ✅ Verificar que Funcionó

1. Abre [github.com/USERNAME/lateral-app](https://github.com/USERNAME/lateral-app)
2. Deberías ver tu código subido
3. Verifica que los archivos importantes están:
   - `README.md` ✓
   - `src/` carpeta ✓
   - `package.json` ✓
   - `package-lock.json` ✓
   - `.gitignore` ✓

---

## 📝 Mi .gitignore Incluye

✅ `node_modules/` - No sube las dependencias  
✅ `dist/` - No sube la compilación  
✅ `package-lock.json` - Opcional (depende del equipo)  
✅ `.env` - No sube variables de entorno  
✅ `.vscode/` - No sube configuración del editor  
✅ `.idea/` - No sube configuración de IDE  
✅ `*.log` - No sube archivos de log  
✅ `.DS_Store` - No sube archivos de macOS  

---

## 🚀 Ejemplo Completo

```bash
# 1. Ir a la carpeta
cd e:\Work\Lateral\lateral-app

# 2. Revisar estado
git status

# 3. Configurar (primera vez)
git config --global user.name "Juan Pérez"
git config --global user.email "juan@ejemplo.com"

# 4. Inicializar (si no está)
git init

# 5. Añadir archivos
git add .

# 6. Primer commit
git commit -m "Initial commit: Kanban task management app"

# 7. Agregar remoto (cambiar USERNAME y REPOSITORY)
git remote add origin https://github.com/juan/lateral-app.git

# 8. Cambiar rama a main
git branch -M main

# 9. Subir
git push -u origin main

# 10. Verificar en GitHub
# Abre https://github.com/juan/lateral-app
```

---

## 💡 Tips Importantes

- **Primer push**: Usa `git push -u origin main` para emparejar ramas
- **Commits futuros**: Usa solo `git push`
- **Mensaje de commit**: Sé descriptivo pero conciso
- **.gitignore**: Asegúrate que esté ANTES de hacer `git add .`
- **Token vs Password**: GitHub desactivó passwords en 2021, usa token o SSH

---

## ❌ Errores Comunes

### Error: "fatal: not a git repository"
```bash
# Solución: inicializar git
git init
```

### Error: "Please tell me who you are"
```bash
# Solución: configurar usuario
git config --global user.email "tu@email.com"
git config --global user.name "Tu Nombre"
```

### Error: "remote origin already exists"
```bash
# Solución: cambiar el remote
git remote remove origin
git remote add origin https://github.com/USERNAME/REPOSITORY.git
```

### Error: "Authentication failed"
```bash
# Solución: usa un token personal, no contraseña
# Ve a https://github.com/settings/tokens
```

---

## ✨ ¡Listo!

Tu proyecto estará en GitHub. Ahora puedes:
- 👥 Compartirlo con otros desarrolladores
- 📊 Trackear cambios con commits
- 🔄 Colaborar en equipo
- 📦 Usarlo como portafolio

¡Felicidades! 🎉
