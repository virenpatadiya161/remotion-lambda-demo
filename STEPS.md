- `Set-Location $env:TEMP`
- `npx.cmd create-video@latest --hello-world remotion-lambda-demo`
- `Set-Location .\remotion-lambda-demo`
- `npm.cmd install`
- `$remotionVersion = node -p "require('./node_modules/remotion/package.json').version"`
- `npm.cmd install --save-exact "@remotion/lambda@$remotionVersion"`
- `aws configure list-profiles`

//--------------------------------------------------------------------------------------------------------
### Render `HelloWorld` locally

**1. Go to the demo folder.** You’re already there in the prompt you shared.

```powershell
Set-Location -LiteralPath 'E:\161.apps\New folder\remotion-lambda-demo'
```

**2. Render the sample.**

```powershell
npx.cmd remotion render src/index.ts HelloWorld out/hello-world.mp4
```

**3. Open the MP4** after the render finishes.

```powershell
Invoke-Item -LiteralPath '.\out\hello-world.mp4'
```

The MP4 is saved inside `remotion-lambda-demo`, outside the DivyaYatra repo.
//--------------------------------------------------------------------------------------------------------
Turn three of my own photos and two lines of text into a **9-second vertical MP4**

### 1. Add your photos

In PowerShell, open the demo’s photo folder:
'.\public\photos' - image add on this

### 2. Create `src/photo-sample.tsx`

### 3. Create `photo-props.json`

### 4. Render and open the video

```powershell
npx.cmd remotion render src/photo-sample.tsx PhotoSample out/photo-sample.mp4 --props=./photo-props.json
```

open it:

```powershell
Invoke-Item -LiteralPath '.\out\photo-sample.mp4'
```
//--------------------------------------------------------------------------------------------------------