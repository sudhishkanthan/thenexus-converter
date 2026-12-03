import os
import sys
import shutil
import ctypes
import tkinter as tk
from tkinter import ttk, messagebox, filedialog
from PIL import Image, ImageTk
import winreg

APP_NAME = "Sen-Tamil Converter by Nexus Path Studios"
SCRIPT_NAME = "Sentamil_Converter.jsx"
LOGO_NAME = "LOGO.png"
WEB_TOOL_NAME = "test_converter.html"

def is_admin():
    try:
        return ctypes.windll.shell32.IsUserAnAdmin()
    except Exception:
        return False

def get_bundle_dir():
    # PyInstaller temp folder or current script folder
    if hasattr(sys, '_MEIPASS'):
        return sys._MEIPASS
    return os.path.dirname(os.path.abspath(__file__))

def find_photoshop_installations():
    paths = []
    roots = [
        r"C:\Program Files\Adobe",
        r"C:\Program Files (x86)\Adobe"
    ]
    for root in roots:
        if os.path.exists(root):
            try:
                for item in os.listdir(root):
                    full = os.path.join(root, item)
                    if os.path.isdir(full) and "Photoshop" in item:
                        scripts_dir = os.path.join(full, "Presets", "Scripts")
                        if os.path.exists(scripts_dir):
                            paths.append((item, scripts_dir))
            except Exception:
                pass
    
    # Also check registry
    reg_keys = [
        r"SOFTWARE\Adobe\Photoshop",
        r"SOFTWARE\WOW6432Node\Adobe\Photoshop"
    ]
    for rk in reg_keys:
        try:
            with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, rk) as key:
                num_subkeys = winreg.QueryInfoKey(key)[0]
                for i in range(num_subkeys):
                    sub_name = winreg.EnumKey(key, i)
                    with winreg.OpenKey(key, sub_name) as sub_key:
                        try:
                            app_path, _ = winreg.QueryValueEx(sub_key, "ApplicationPath")
                            if app_path and os.path.exists(app_path):
                                scripts_dir = os.path.join(app_path, "Presets", "Scripts")
                                if os.path.exists(scripts_dir):
                                    entry = (f"Adobe Photoshop {sub_name}", scripts_dir)
                                    if entry not in paths:
                                        paths.append(entry)
                        except Exception:
                            pass
        except Exception:
            pass

    return paths

class InstallerApp:
    def __init__(self, root):
        self.root = root
        self.root.title("Setup - " + APP_NAME)
        self.root.geometry("620x560")
        self.root.resizable(False, False)
        self.root.configure(bg="#1a1c23")

        # Set icon if available
        bundle_dir = get_bundle_dir()
        self.bundle_dir = bundle_dir
        
        # Header banner
        header_frame = tk.Frame(root, bg="#121318", pady=10)
        header_frame.pack(fill="x")

        # Load Logo
        logo_path = os.path.join(bundle_dir, LOGO_NAME)
        if os.path.exists(logo_path):
            try:
                pil_img = Image.open(logo_path)
                # Max width 340
                max_w = 340
                ratio = max_w / float(pil_img.size[0])
                target_h = int(float(pil_img.size[1]) * float(ratio))
                pil_img = pil_img.resize((max_w, target_h), Image.Resampling.LANCZOS)
                self.logo_tk = ImageTk.PhotoImage(pil_img)
                lbl_logo = tk.Label(header_frame, image=self.logo_tk, bg="#121318")
                lbl_logo.pack(pady=4)
            except Exception as e:
                pass

        lbl_title = tk.Label(header_frame, text="Sen-Tamil Converter for Adobe Photoshop", 
                             font=("Segoe UI", 12, "bold"), fg="#ffffff", bg="#121318")
        lbl_title.pack()
        lbl_sub = tk.Label(header_frame, text="by Nexus Path Studios  •  SR Font & Tanglish Converter Installer", 
                            font=("Segoe UI", 9), fg="#38bdf8", bg="#121318")
        lbl_sub.pack(pady=2)

        # Content frame
        content_frame = tk.Frame(root, bg="#1a1c23", padx=20, pady=12)
        content_frame.pack(fill="both", expand=True)

        # Section 1: Photoshop Detection
        lbl_sec1 = tk.Label(content_frame, text="1. Select Adobe Photoshop Installations:", 
                            font=("Segoe UI", 10, "bold"), fg="#e2e8f0", bg="#1a1c23")
        lbl_sec1.pack(anchor="w", pady=(4, 6))

        self.ps_vars = {}
        self.detected_ps = find_photoshop_installations()

        ps_list_frame = tk.Frame(content_frame, bg="#222632", bd=1, relief="solid")
        ps_list_frame.pack(fill="x", pady=4, ipady=4)

        if self.detected_ps:
            for name, path in self.detected_ps:
                var = tk.BooleanVar(value=True)
                self.ps_vars[path] = var
                cb = tk.Checkbutton(ps_list_frame, text=f"{name} ({path})", variable=var,
                                    font=("Segoe UI", 9), fg="#f8fafc", bg="#222632",
                                    selectcolor="#185cac", activebackground="#222632", activeforeground="#ffffff")
                cb.pack(anchor="w", padx=10, pady=3)
        else:
            lbl_none = tk.Label(ps_list_frame, text="No Photoshop installations auto-detected in standard locations.",
                                font=("Segoe UI", 9, "italic"), fg="#94a3b8", bg="#222632")
            lbl_none.pack(anchor="w", padx=10, pady=6)

        # Custom folder button
        custom_frame = tk.Frame(content_frame, bg="#1a1c23")
        custom_frame.pack(fill="x", pady=4)
        btn_custom = tk.Button(custom_frame, text="+ Add Custom Photoshop Scripts Folder...",
                               font=("Segoe UI", 8), bg="#334155", fg="#e2e8f0", bd=0, padx=8, pady=3,
                               command=self.add_custom_folder)
        btn_custom.pack(anchor="w")

        # Section 2: Extra Options
        lbl_sec2 = tk.Label(content_frame, text="2. Installation Options:", 
                            font=("Segoe UI", 10, "bold"), fg="#e2e8f0", bg="#1a1c23")
        lbl_sec2.pack(anchor="w", pady=(10, 4))

        self.var_desktop = tk.BooleanVar(value=True)
        cb_desk = tk.Checkbutton(content_frame, text="Create Desktop Shortcut for Standalone Web Converter Tool",
                                 variable=self.var_desktop, font=("Segoe UI", 9),
                                 fg="#cbd5e1", bg="#1a1c23", selectcolor="#185cac",
                                 activebackground="#1a1c23", activeforeground="#ffffff")
        cb_desk.pack(anchor="w", padx=4)

        # Status / Log Box
        self.status_var = tk.StringVar(value="Ready to install.")
        lbl_status = tk.Label(content_frame, textvariable=self.status_var,
                              font=("Segoe UI", 9), fg="#38bdf8", bg="#1a1c23")
        lbl_status.pack(anchor="w", pady=(10, 4))

        # Bottom Button Bar
        btn_bar = tk.Frame(root, bg="#121318", pady=12, padx=20)
        btn_bar.pack(fill="x", side="bottom")

        btn_cancel = tk.Button(btn_bar, text="Exit", font=("Segoe UI", 9),
                               bg="#334155", fg="#ffffff", bd=0, padx=16, pady=6,
                               command=root.quit)
        btn_cancel.pack(side="left")

        btn_install = tk.Button(btn_bar, text=">> INSTALL NOW <<", font=("Segoe UI", 10, "bold"),
                                bg="#185cac", fg="#ffffff", bd=0, padx=24, pady=6,
                                activebackground="#1473e6", activeforeground="#ffffff",
                                cursor="hand2", command=self.do_install)
        btn_install.pack(side="right")

    def add_custom_folder(self):
        folder = filedialog.askdirectory(title="Select Photoshop Presets/Scripts folder")
        if folder:
            if folder not in self.ps_vars:
                var = tk.BooleanVar(value=True)
                self.ps_vars[folder] = var
                self.status_var.set(f"Added custom folder: {folder}")
                messagebox.showinfo("Folder Added", f"Added folder:\n{folder}")

    def do_install(self):
        selected_targets = [p for p, v in self.ps_vars.items() if v.get()]
        if not selected_targets:
            messagebox.showwarning("No Target Selected", "Please select at least one Photoshop scripts folder.")
            return

        bundle_dir = self.bundle_dir
        src_script = os.path.join(bundle_dir, SCRIPT_NAME)
        src_logo = os.path.join(bundle_dir, LOGO_NAME)

        if not os.path.exists(src_script):
            messagebox.showerror("Missing File", f"Cannot find {SCRIPT_NAME} inside installer bundle.")
            return

        installed_count = 0
        errors = []

        for target_dir in selected_targets:
            try:
                os.makedirs(target_dir, exist_ok=True)
                # Copy JSX script
                dest_script = os.path.join(target_dir, SCRIPT_NAME)
                shutil.copy2(src_script, dest_script)

                # Copy LOGO
                if os.path.exists(src_logo):
                    dest_logo = os.path.join(target_dir, LOGO_NAME)
                    shutil.copy2(src_logo, dest_logo)

                installed_count += 1
            except Exception as e:
                errors.append(f"{target_dir}: {str(e)}")

        # 1. Install CEP Extension into %APPDATA%\Adobe\CEP\extensions\com.nexuspath.sentamil.converter
        cep_installed = False
        try:
            # Enable PlayerDebugMode for all CSXS versions
            for csxs_v in range(7, 18):
                try:
                    k_path = f"Software\\Adobe\\CSXS.{csxs_v}"
                    with winreg.CreateKey(winreg.HKEY_CURRENT_USER, k_path) as k:
                        winreg.SetValueEx(k, "PlayerDebugMode", 0, winreg.REG_SZ, "1")
                except Exception:
                    pass

            cep_target = os.path.expandvars(r'%APPDATA%\Adobe\CEP\extensions\com.nexuspath.sentamil.converter')
            os.makedirs(os.path.join(cep_target, 'CSXS'), exist_ok=True)
            os.makedirs(os.path.join(cep_target, 'jsx'), exist_ok=True)
            os.makedirs(os.path.join(cep_target, 'icons'), exist_ok=True)

            cep_src = os.path.join(bundle_dir, 'cep')
            if os.path.exists(cep_src):
                for root, dirs, files in os.walk(cep_src):
                    rel = os.path.relpath(root, cep_src)
                    dest_root = os.path.join(cep_target, rel) if rel != '.' else cep_target
                    os.makedirs(dest_root, exist_ok=True)
                    for f in files:
                        shutil.copy2(os.path.join(root, f), os.path.join(dest_root, f))
                cep_installed = True
        except Exception as e:
            errors.append(f"CEP Extension: {str(e)}")

        # 2. Install UXP Plugin directly to Photoshop Plugins folder
        uxp_installed = False
        try:
            uxp_target = os.path.expandvars(r'%APPDATA%\Adobe\UXP\Plugins\External\com.sentamil.converter_1.0.0')
            os.makedirs(uxp_target, exist_ok=True)
            uxp_files = ['manifest.json', 'index.html', 'style.css', 'plugin.js', 'converter.js', 'LOGO.png']
            for uf in uxp_files:
                src_uf = os.path.join(bundle_dir, uf)
                if os.path.exists(src_uf):
                    shutil.copy2(src_uf, os.path.join(uxp_target, uf))
            
            src_icons = os.path.join(bundle_dir, 'icons')
            dest_icons = os.path.join(uxp_target, 'icons')
            os.makedirs(dest_icons, exist_ok=True)
            if os.path.exists(src_icons):
                for ic in os.listdir(src_icons):
                    shutil.copy2(os.path.join(src_icons, ic), os.path.join(dest_icons, ic))
            
            uxp_installed = True
        except Exception as e:
            errors.append(f"UXP Plugin: {str(e)}")

        # 3. Copy packages to Desktop (.zxp, .ccx)
        desktop = os.path.join(os.path.expanduser("~"), "Desktop")
        try:
            for pkg in ["SenTamil_Converter.zxp", "SenTamil_Converter.ccx"]:
                src_pkg = os.path.join(bundle_dir, pkg)
                if os.path.exists(src_pkg):
                    shutil.copy2(src_pkg, os.path.join(desktop, pkg))
        except Exception:
            pass

        # 4. Desktop Shortcut for Web Tester
        if self.var_desktop.get():
            try:
                web_src = os.path.join(bundle_dir, WEB_TOOL_NAME)
                if os.path.exists(web_src):
                    appdata_dest_dir = os.path.join(os.environ.get("APPDATA", ""), "NexusPathStudios", "SenTamilConverter")
                    os.makedirs(appdata_dest_dir, exist_ok=True)
                    
                    for f in [WEB_TOOL_NAME, "converter.js", LOGO_NAME]:
                        src_f = os.path.join(bundle_dir, f)
                        if os.path.exists(src_f):
                            shutil.copy2(src_f, os.path.join(appdata_dest_dir, f))

                    shortcut_file = os.path.join(desktop, "Sen-Tamil Converter (Web).url")
                    with open(shortcut_file, "w", encoding="utf-8") as url_f:
                        tool_path = os.path.join(appdata_dest_dir, WEB_TOOL_NAME).replace("\\", "/")
                        url_f.write(f"[InternetShortcut]\nURL=file:///{tool_path}\nIconIndex=0\n")
            except Exception as e:
                pass

        if installed_count > 0 or uxp_installed or cep_installed:
            self.status_var.set(f"Successfully installed Plugin & Extensions!")
            msg = (
                f"Installation Successful!\n\n"
                f"★ PHOTOSHOP EXTENSIONS PANEL:\n"
                f"1. Open or restart Adobe Photoshop.\n"
                f"2. Go to: Window > Extensions > Sen-Tamil Converter by Nexus Path Studios\n"
                f"   (or Window > Extensions (legacy))\n"
                f"3. Docks directly as a live panel inside Photoshop!\n\n"
                f"★ UXP PLUGINS PANEL:\n"
                f"• Also available via: Plugins > Sen-Tamil Converter\n\n"
                f"★ PACKAGES ON YOUR DESKTOP:\n"
                f"• 'SenTamil_Converter.zxp' (CEP Extensions Installer)\n"
                f"• 'SenTamil_Converter.ccx' (Creative Cloud Plugin)\n\n"
                f"★ PHOTOSHOP SCRIPT (LEGACY):\n"
                f"• Available at: File > Scripts > Sentamil_Converter\n"
            )
            if errors:
                msg += f"\nNote: " + "\n".join(errors)
            messagebox.showinfo("Setup Complete - Nexus Path Studios", msg)
            self.root.quit()
        else:
            messagebox.showerror("Installation Failed", "Could not install to selected locations:\n" + "\n".join(errors))

def main():
    if not is_admin():
        # Re-run with admin privileges
        script = os.path.abspath(sys.argv[0])
        params = " ".join([f'"{arg}"' for arg in sys.argv[1:]])
        ret = ctypes.windll.shell32.ShellExecuteW(None, "runas", sys.executable, f'"{script}" {params}', None, 1)
        if ret > 32:
            sys.exit(0)
        else:
            # User cancelled UAC prompt or failed, proceed anyway
            pass

    root = tk.Tk()
    app = InstallerApp(root)
    root.mainloop()

if __name__ == "__main__":
    main()
