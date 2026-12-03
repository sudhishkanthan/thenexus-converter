# -*- mode: python ; coding: utf-8 -*-


a = Analysis(
    ['C:\\Users\\sudhi\\.gemini\\antigravity-ide\\scratch\\photoshop-sentamil-converter-plugin\\installer_gui.py'],
    pathex=[],
    binaries=[],
    datas=[('C:\\Users\\sudhi\\.gemini\\antigravity-ide\\scratch\\photoshop-sentamil-converter-plugin\\SenTamil_Converter.zxp', '.'), ('C:\\Users\\sudhi\\.gemini\\antigravity-ide\\scratch\\photoshop-sentamil-converter-plugin\\cep', 'cep'), ('C:\\Users\\sudhi\\.gemini\\antigravity-ide\\scratch\\photoshop-sentamil-converter-plugin\\LOGO.png', '.')],
    hiddenimports=[],
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[],
    noarchive=False,
)
pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    [],
    exclude_binaries=True,
    name='Setup_SenTamil_Converter',
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=True,
    console=False,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
    icon=['C:\\Users\\sudhi\\.gemini\\antigravity-ide\\scratch\\photoshop-sentamil-converter-plugin\\installer_icon.ico'],
)
coll = COLLECT(
    exe,
    a.binaries,
    a.datas,
    strip=False,
    upx=True,
    upx_exclude=[],
    name='Setup_SenTamil_Converter',
)
